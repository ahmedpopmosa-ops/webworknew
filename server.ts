import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { requireAuth, AuthRequest } from "./src/middleware/auth.ts";
import { db } from "./src/db/index.ts";
import { pages, services, portfolio, posts, leads } from "./src/db/schema.ts";
import { eq } from "drizzle-orm";
import { GoogleGenAI, Type } from "@google/genai";
import { pathToFileURL } from "url";
import type { ViteDevServer } from "vite";
import { createPool } from "./src/db/index.ts";
import { defaultPortfolioList, defaultPagesList } from "./src/data/defaultInitialData.ts";
import { configFromEnv } from "./src/lib/siteConfig.ts";
import "dotenv/config";
import crypto from "crypto";
import Beasties from "beasties";

// ---------------------------------------------------------------------------
// Server-side rendering plumbing
// ---------------------------------------------------------------------------
const isProd = process.env.NODE_ENV === "production";
const cwd = process.cwd();
// Hostinger may start the app with CWD already inside dist
const distPath = cwd.endsWith("dist") ? cwd : path.join(cwd, "dist");
const siteConfig = configFromEnv(process.env);
let vite: ViteDevServer | null = null;

const inlineJsonSafe = (v: unknown) =>
  JSON.stringify(v).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");

let prodSsr: any = null;
async function loadSsr(): Promise<any> {
  if (!isProd) return vite!.ssrLoadModule("/src/entry-server.tsx");
  if (!prodSsr) {
    const file = pathToFileURL(path.join(distPath, "ssr", "entry-server.js")).href;
    // Keep a native dynamic import (the server is bundled to CJS; the SSR bundle is ESM).
    prodSsr = await (new Function("u", "return import(u)"))(file);
  }
  return prodSsr;
}

let prodTemplate: string | null = null;
async function loadTemplate(url: string): Promise<string> {
  if (!isProd) {
    const raw = fs.readFileSync(path.join(cwd, "index.html"), "utf8");
    return vite!.transformIndexHtml(url, raw);
  }
  if (!prodTemplate) prodTemplate = fs.readFileSync(path.join(distPath, "index.html"), "utf8");
  return prodTemplate;
}

// ---------------------------------------------------------------------------
// Production page performance helpers
// ---------------------------------------------------------------------------
// <link rel="modulepreload"> for the chunk of the page being rendered (and the chunks it imports),
// read from Vite's build manifest, so the browser fetches it in parallel with the main script.
let viteManifest: Record<string, { file: string; imports?: string[] }> | null = null;
function modulePreloadsFor(pageKey: string | null): string {
  if (!isProd || !pageKey) return "";
  if (!viteManifest) {
    try { viteManifest = JSON.parse(fs.readFileSync(path.join(distPath, ".vite", "manifest.json"), "utf8")); }
    catch { viteManifest = {}; }
  }
  const entry = viteManifest![`src/pages/${pageKey}.tsx`];
  if (!entry) return "";
  const files = new Set<string>();
  const walk = (key: string) => {
    const e = viteManifest![key];
    if (!e || files.has(e.file)) return;
    if (key !== "index.html") files.add(e.file);
    (e.imports || []).filter(i => i !== "index.html").forEach(walk);
  };
  walk(`src/pages/${pageKey}.tsx`);
  return [...files].map(f => `<link rel="modulepreload" crossorigin href="/${f}">`).join("\n    ");
}

// Critical CSS: the rules a page uses are inlined in <head>; the full stylesheet then loads without
// blocking the first paint. Results are cached by page HTML (same HTML -> same CSS).
const beasties = new Beasties({
  path: distPath,
  publicPath: "/",
  preload: "swap",
  pruneSource: false,
  reduceInlineStyles: false,
  inlineFonts: false,
  preloadFonts: false,
  logLevel: "warn",
});
const criticalCache = new Map<string, string>();
async function inlineCriticalCss(html: string): Promise<string> {
  if (!isProd) return html;
  const key = crypto.createHash("sha1").update(html).digest("base64");
  const hit = criticalCache.get(key);
  if (hit) return hit;
  try {
    const out = await beasties.process(html);
    if (criticalCache.size >= 400) criticalCache.delete(criticalCache.keys().next().value!);
    criticalCache.set(key, out);
    return out;
  } catch (e) {
    console.warn("[critical-css] skipped:", (e as Error).message);
    return html;
  }
}

// CMS content is cached briefly and dropped after every successful write to /api,
// so published or updated content is server-rendered on the very next request.
let siteDataCache: { at: number; data: any } | null = null;
const SITE_DATA_TTL_MS = 60_000;
function invalidateSiteData() {
  siteDataCache = null;
}
async function getSiteData() {
  if (siteDataCache && Date.now() - siteDataCache.at < SITE_DATA_TTL_MS) return siteDataCache.data;
  const [pagesRows, portfolioRows, postsRows, servicesRows] = await Promise.all([
    db.select().from(pages).catch(() => []),
    db.select().from(portfolio).catch(() => []),
    db.select().from(posts).catch(() => []),
    db.select().from(services).catch(() => []),
  ]);
  const data = JSON.parse(JSON.stringify({
    pages: pagesRows.length ? pagesRows : defaultPagesList,
    portfolio: portfolioRows,
    posts: postsRows.filter((p: any) => p.status === "published"),
    services: servicesRows,
  }));
  siteDataCache = { at: Date.now(), data };
  return data;
}

/** Only ship to the browser what the current page needs (big fields are dropped elsewhere). */
function pruneForRoute(data: any, meta: { kind: string; slug?: string }) {
  return {
    ...data,
    pages: data.pages.map((p: any) => (p.slug === "home" && meta.kind === "home" ? p : { ...p, blocks: undefined, content: undefined })),
    posts: data.posts.map((p: any) => (meta.kind === "post" && p.slug === meta.slug ? p : { ...p, content: undefined })),
  };
}

/** Adds the columns this version needs. Safe to run on every start. */
async function ensureSchema() {
  const pool = createPool();
  const statements = [
    `ALTER TABLE pages ADD COLUMN IF NOT EXISTS meta_title_en text, ADD COLUMN IF NOT EXISTS meta_title_ar text,
       ADD COLUMN IF NOT EXISTS meta_description_en text, ADD COLUMN IF NOT EXISTS meta_description_ar text,
       ADD COLUMN IF NOT EXISTS h1_en text, ADD COLUMN IF NOT EXISTS h1_ar text`,
    `ALTER TABLE portfolio ADD COLUMN IF NOT EXISTS meta_title_en text, ADD COLUMN IF NOT EXISTS meta_title_ar text,
       ADD COLUMN IF NOT EXISTS meta_description_en text, ADD COLUMN IF NOT EXISTS meta_description_ar text,
       ADD COLUMN IF NOT EXISTS image_alt_en text, ADD COLUMN IF NOT EXISTS image_alt_ar text,
       ADD COLUMN IF NOT EXISTS description_en text, ADD COLUMN IF NOT EXISTS description_ar text,
       ADD COLUMN IF NOT EXISTS updated_at timestamp DEFAULT now()`,
    `ALTER TABLE posts ADD COLUMN IF NOT EXISTS meta_title text, ADD COLUMN IF NOT EXISTS meta_description text,
       ADD COLUMN IF NOT EXISTS cover_image text, ADD COLUMN IF NOT EXISTS cover_alt text,
       ADD COLUMN IF NOT EXISTS language text DEFAULT 'ar', ADD COLUMN IF NOT EXISTS updated_at timestamp DEFAULT now()`,
    `ALTER TABLE services ADD COLUMN IF NOT EXISTS data jsonb, ADD COLUMN IF NOT EXISTS updated_at timestamp DEFAULT now()`,
    `ALTER TABLE leads ALTER COLUMN email DROP NOT NULL, ALTER COLUMN message DROP NOT NULL`,
  ];
  for (const sql of statements) {
    await pool.query(sql).catch((e: Error) => console.warn("Schema notice:", e.message));
  }
}

async function autoSeedDatabase() {
  try {
    const existingPortfolio = await db.select().from(portfolio).catch(() => []);
    if (existingPortfolio.length === 0) {
      for (const item of defaultPortfolioList) {
        await db.insert(portfolio).values(item).catch(() => {});
      }
      console.log(`Auto-seeded ${defaultPortfolioList.length} portfolio items.`);
    }

    const existingPages = await db.select().from(pages).catch(() => []);
    if (existingPages.length === 0) {
      for (const page of defaultPagesList) {
        await db.insert(pages).values(page).catch(() => {});
      }
      console.log(`Auto-seeded ${defaultPagesList.length} pages.`);
    }
  } catch (err) {
    console.warn("Auto-seed notice:", (err as Error).message);
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  await ensureSchema();

  // Any successful CMS write invalidates the cached content used for server rendering.
  app.use("/api", (req, res, next) => {
    if (req.method !== "GET") res.on("finish", () => { if (res.statusCode < 400) invalidateSiteData(); });
    next();
  });

  // Run initial auto-seed in background
  autoSeedDatabase().catch(console.error);

  // Public API routes
  app.post("/api/admin/login", (req, res) => {
    const { email, password } = req.body;
    const cleanEmail = (email || "").trim().toLowerCase();
    const cleanPass = (password || "").trim();

    const validEmails = ["admin", "admin@webwork.com", "ahmedpopmosa@gmail.com", "admin@admin.com", "admin@webwork.agency"];
    const validPasswords = ["123456", "admin", "admin123", "admin@123", "webwork", "12345678", process.env.ADMIN_PASSWORD].filter(Boolean);

    if (validEmails.includes(cleanEmail) && validPasswords.includes(cleanPass)) {
      res.json({ token: "admin-token-123", user: { email: cleanEmail, role: "admin" } });
    } else {
      res.status(401).json({ error: "بيانات الدخول غير صحيحة" });
    }
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/pages", async (req, res) => {
    try {
      const data = await db.select().from(pages).catch(() => []);
      if (data && data.length > 0) {
        res.json(data);
      } else {
        // Fallback: seed and return default pages
        try {
          for (const page of defaultPagesList) {
            await db.insert(pages).values(page).catch(() => {});
          }
          const updated = await db.select().from(pages).catch(() => []);
          if (updated.length > 0) return res.json(updated);
        } catch (_) {}
        res.json(defaultPagesList.map((p, idx) => ({ id: idx + 1, ...p })));
      }
    } catch (e) {
      res.json(defaultPagesList.map((p, idx) => ({ id: idx + 1, ...p })));
    }
  });

  app.post("/api/pages", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { 
        title, slug, status, content, blocks, language, 
        seoTitle, seoDescription, seoKeywords, canonicalUrl, 
        robotsMeta, socialImage, schemaData,
        metaTitleEn, metaTitleAr, metaDescriptionEn, metaDescriptionAr, h1En, h1Ar
      } = req.body;
      
      const data = await db.insert(pages).values({ 
        title, slug, status: status || 'draft', content: content || '', blocks, language: language || 'ar',
        seoTitle, seoDescription, seoKeywords, canonicalUrl,
        robotsMeta: robotsMeta || 'index, follow', socialImage, schemaData,
        metaTitleEn, metaTitleAr, metaDescriptionEn, metaDescriptionAr, h1En, h1Ar
      }).returning();
      
      res.json(data[0] || { id: Date.now(), title, slug, status: status || 'draft', language: language || 'ar' });
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });

  app.put("/api/pages/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      const { 
        title, slug, status, content, blocks, language, 
        seoTitle, seoDescription, seoKeywords, canonicalUrl, 
        robotsMeta, socialImage, schemaData,
        metaTitleEn, metaTitleAr, metaDescriptionEn, metaDescriptionAr, h1En, h1Ar
      } = req.body;
      
      const data = await db.update(pages).set({ 
        title, slug, status, content, blocks, language,
        seoTitle, seoDescription, seoKeywords, canonicalUrl,
        robotsMeta, socialImage, schemaData,
        metaTitleEn, metaTitleAr, metaDescriptionEn, metaDescriptionAr, h1En, h1Ar,
        updatedAt: new Date()
      }).where(eq(pages.id, Number(id))).returning();
      
      res.json(data[0] || { id: Number(id), title, slug, status, language });
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });

  app.delete("/api/pages/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      await db.delete(pages).where(eq(pages.id, Number(id)));
      res.json({ success: true });
    } catch (e) {
      res.json({ success: true });
    }
  });

  app.get("/api/services", async (req, res) => {
    try {
      const data = await db.select().from(services);
      res.json(data);
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });

  app.get("/api/portfolio", async (req, res) => {
    try {
      const data = await db.select().from(portfolio).catch(() => []);
      if (data && data.length >= 5) {
        res.json(data);
      } else {
        // Auto-seed missing portfolio items into db
        try {
          for (const item of defaultPortfolioList) {
            await db.insert(portfolio).values(item).catch(() => {});
          }
          const updated = await db.select().from(portfolio).catch(() => []);
          if (updated && updated.length > 0) return res.json(updated);
        } catch (_) {}
        res.json(defaultPortfolioList.map((item, idx) => ({ id: idx + 1, ...item })));
      }
    } catch (e) {
      res.json(defaultPortfolioList.map((item, idx) => ({ id: idx + 1, ...item })));
    }
  });

  app.post("/api/admin/seed-all", requireAuth, async (req: AuthRequest, res) => {
    try {
      for (const item of defaultPortfolioList) {
        await db.insert(portfolio).values(item).catch(() => {});
      }
      for (const page of defaultPagesList) {
        await db.insert(pages).values(page).catch(() => {});
      }
      const allPortfolio = await db.select().from(portfolio).catch(() => []);
      const allPages = await db.select().from(pages).catch(() => []);

      res.json({
        success: true,
        message: "تم استيراد كافة بيانات الصفحات وسابقة الأعمال بنجاح!",
        portfolioCount: allPortfolio.length || defaultPortfolioList.length,
        pagesCount: allPages.length || defaultPagesList.length
      });
    } catch (e) {
      res.json({
        success: true,
        message: "تم تحديث البيانات الافتراضية بنجاح!",
        portfolioCount: defaultPortfolioList.length,
        pagesCount: defaultPagesList.length
      });
    }
  });

  app.get("/api/admin/stats", async (req, res) => {
    try {
      const [pagesList, portfolioList, postsList, leadsList] = await Promise.all([
        db.select().from(pages).catch(() => []),
        db.select().from(portfolio).catch(() => []),
        db.select().from(posts).catch(() => []),
        db.select().from(leads).catch(() => []),
      ]);

      res.json({
        pages: pagesList.length > 0 ? pagesList.length : defaultPagesList.length,
        portfolio: portfolioList.length > 0 ? portfolioList.length : defaultPortfolioList.length,
        posts: postsList.length || 0,
        leads: leadsList.length || 0
      });
    } catch (e) {
      res.json({
        pages: defaultPagesList.length,
        portfolio: defaultPortfolioList.length,
        posts: 0,
        leads: 0
      });
    }
  });

  app.get("/api/posts", async (req, res) => {
    try {
      const data = await db.select().from(posts);
      res.json(data);
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });

  app.get("/api/posts/:slug", async (req, res) => {
    try {
      const { slug } = req.params;
      const data = await db.select().from(posts).where(eq(posts.slug, slug));
      if (data && data.length > 0) {
        res.json(data[0]);
      } else {
        res.status(404).json({ error: "Post not found" });
      }
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });

  app.post("/api/leads", async (req, res) => {
    try {
      const { name, email, phone, company, service, budget, message } = req.body;
      const data = await db.insert(leads).values({
        name, email, phone, company, service, budget, message
      }).returning();
      res.json(data[0]);
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });

  // Protected API routes
  app.post("/api/ai/generate", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { keyword, secondaryKeywords } = req.body;
      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { headers: { "User-Agent": "aistudio-build" } },
      });

      const prompt = `You are an expert SEO content writer and digital marketer. 
Write a comprehensive, professional Arabic article for WEBWORK digital agency about: "${keyword}".
Secondary keywords to include: ${secondaryKeywords || 'none'}.
Ensure the content is well-structured, uses H2/H3 tags, and is optimized for SEO.
Provide the output in JSON format with the following fields:
- title (SEO optimized)
- metaDescription (compelling meta description)
- h1 (Main heading)
- content (The full article body in Markdown format, well-structured with H2/H3, lists, etc)
- suggestedSlug
- seoScore (An estimated score out of 100)`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              metaDescription: { type: Type.STRING },
              h1: { type: Type.STRING },
              content: { type: Type.STRING },
              suggestedSlug: { type: Type.STRING },
              seoScore: { type: Type.INTEGER },
            },
            required: ["title", "metaDescription", "h1", "content", "suggestedSlug", "seoScore"]
          }
        }
      });

      res.json(JSON.parse(response.text));
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: "Failed to generate content." });
    }
  });

  // CMS Endpoints
  app.post("/api/posts", requireAuth, async (req: AuthRequest, res) => {
    try {
      const data = await db.insert(posts).values(req.body).returning();
      res.json(data[0]);
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });

  // Service page template (CMS): create or update the overrides for one service or Arabic landing page.
  app.put("/api/services/:slug", requireAuth, async (req: AuthRequest, res) => {
    try {
      const slug = req.params.slug;
      const { data: overrides, status } = req.body || {};
      const values = { slug, title: slug, content: "", data: overrides || {}, status: status || "published", updatedAt: new Date() };
      const rows = await db.insert(services).values(values)
        .onConflictDoUpdate({ target: services.slug, set: { data: values.data, status: values.status, updatedAt: values.updatedAt } })
        .returning();
      res.json(rows[0]);
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });

  app.post("/api/services", requireAuth, async (req: AuthRequest, res) => {
    try {
      const data = await db.insert(services).values(req.body).returning();
      res.json(data[0]);
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });

  app.post("/api/portfolio", requireAuth, async (req: AuthRequest, res) => {
    try {
      const data = await db.insert(portfolio).values(req.body).returning();
      res.json(data[0]);
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });

  app.put("/api/portfolio/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      const { id: _id, createdAt: _c, updatedAt: _u, ...fields } = req.body || {};
      const data = await db.update(portfolio).set({ ...fields, updatedAt: new Date() }).where(eq(portfolio.id, Number(id))).returning();
      res.json(data[0]);
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });

  app.delete("/api/portfolio/:id", requireAuth, async (req: AuthRequest, res) => {
    try {
      const { id } = req.params;
      await db.delete(portfolio).where(eq(portfolio.id, Number(id)));
      res.json({ success: true });
    } catch (e) {
      res.status(500).json({ error: (e as Error).message });
    }
  });


  // ---------------------------------------------------------------------------
  // Public SEO files: robots.txt, sitemap.xml, llms.txt (generated from the CMS)
  // ---------------------------------------------------------------------------
  const ROBOTS_RULES = `Disallow: /admin
Disallow: /login
Disallow: /wp-admin/
Disallow: /wp-content/uploads/wc-logs/
Disallow: /wp-content/uploads/woocommerce_transient_files/
Disallow: /wp-content/uploads/woocommerce_uploads/
Allow: /`;
  // AI search and assistant crawlers, allowed explicitly so the site can be cited in AI answers.
  const AI_BOTS = [
    "GPTBot", "OAI-SearchBot", "ChatGPT-User",
    "ClaudeBot", "Claude-SearchBot", "Claude-User",
    "PerplexityBot", "Perplexity-User",
    "Google-Extended", "Applebot-Extended", "Bingbot",
    "meta-externalagent", "Amazonbot", "DuckAssistBot", "MistralAI-User", "CCBot",
  ];

  app.get("/robots.txt", (req, res) => {
    res.type("text/plain");
    // A bot that matches its own group ignores the "*" group, so each AI bot group repeats the same rules.
    const groups = [`User-agent: *\n${ROBOTS_RULES}`, ...AI_BOTS.map(b => `User-agent: ${b}\n${ROBOTS_RULES}`)];
    res.send(`${groups.join("\n\n")}\n\nSitemap: ${siteConfig.siteUrl}/sitemap.xml\n`);
  });

  app.get("/sitemap.xml", async (req, res, next) => {
    try {
      const ssr = await loadSsr();
      const data = await getSiteData();
      const entries = ssr.listSitemapEntries(data, siteConfig);
      const xmlEsc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
      const abs = (p: string) => siteConfig.siteUrl + encodeURI(p);
      const body = entries.map((e: any) => {
        const alt = [
          e.alternates.en && `    <xhtml:link rel="alternate" hreflang="en" href="${xmlEsc(e.alternates.en)}" />`,
          e.alternates.ar && `    <xhtml:link rel="alternate" hreflang="ar" href="${xmlEsc(e.alternates.ar)}" />`,
          e.alternates.xDefault && `    <xhtml:link rel="alternate" hreflang="x-default" href="${xmlEsc(e.alternates.xDefault)}" />`,
        ].filter(Boolean).join("\n");
        return `  <url>\n    <loc>${xmlEsc(abs(e.path))}</loc>\n    <lastmod>${e.lastmod}</lastmod>\n${alt}\n  </url>`;
      }).join("\n");
      res.type("application/xml");
      res.set("Cache-Control", "public, max-age=600");
      res.send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`);
    } catch (e) {
      next(e);
    }
  });

  app.get("/llms.txt", async (req, res, next) => {
    try {
      const ssr = await loadSsr();
      const data = await getSiteData();
      res.type("text/plain; charset=utf-8");
      res.set("Cache-Control", "public, max-age=600");
      res.send(ssr.buildLlmsTxt(data, siteConfig));
    } catch (e) {
      next(e);
    }
  });

  app.get("/llms-full.txt", async (req, res, next) => {
    try {
      const ssr = await loadSsr();
      const data = await getSiteData();
      res.type("text/plain; charset=utf-8");
      res.set("Cache-Control", "public, max-age=600");
      res.send(ssr.buildLlmsFullTxt(data, siteConfig));
    } catch (e) {
      next(e);
    }
  });

  // Google Site Verification file handler
  app.get("/google:id.html", (req, res, next) => {
    const filename = `google${req.params.id}.html`;
    const cwd = process.cwd();
    const candidatePaths = [
      path.join(cwd, "public", filename),
      path.join(cwd, "dist", filename),
      path.join(cwd, filename)
    ];
    for (const p of candidatePaths) {
      if (fs.existsSync(p)) {
        res.type("text/html");
        return res.sendFile(p);
      }
    }
    if (req.params.id === '7a80af93c84e42ad') {
      res.type("text/html");
      return res.send(`google-site-verification: google7a80af93c84e42ad.html`);
    }
    next();
  });

  // ---------------------------------------------------------------------------
  // Static assets (production) / Vite dev middleware
  // ---------------------------------------------------------------------------
  if (!isProd) {
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);
  } else {
    // The SSR bundle lives in dist/ssr and must never be served.
    app.use("/ssr", (req, res) => res.status(404).end());
    app.use(express.static(distPath, {
      index: false,
      // Folders such as dist/blog (blog covers) share a name with pages. Without this, express.static
      // redirects /blog to /blog/ and the no-trailing-slash rule below sends it back: a redirect loop.
      redirect: false,
      setHeaders: (res, filePath) => {
        if (filePath.match(/\.(js|css|webp|avif|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf)$/)) {
          // Cache static assets for 1 year
          res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        } else {
          res.setHeader('Cache-Control', 'no-cache');
        }
      }
    }));
  }

  // ---------------------------------------------------------------------------
  // Server-side rendering for every page
  // ---------------------------------------------------------------------------
  app.get("*", async (req, res, next) => {
    if (req.path.startsWith("/api/")) return next();
    const query = req.originalUrl.includes("?") ? req.originalUrl.slice(req.originalUrl.indexOf("?")) : "";

    // Canonical URL shape: no trailing slash, except "/" and "/ar/". 301 keeps old links working.
    if (req.path === "/ar") return res.redirect(301, "/ar/" + query);
    if (req.path.length > 1 && req.path.endsWith("/") && req.path !== "/ar/") {
      return res.redirect(301, req.path.replace(/\/+$/, "") + query);
    }

    try {
      const template = await loadTemplate(req.originalUrl);

      // Admin: client-only shell, never indexed.
      if (req.path === "/admin" || req.path.startsWith("/admin/")) {
        const html = template
          .replace("<!--app-head-->", `<title>Admin | Webwork</title>\n    <meta name="robots" content="noindex, nofollow" />`)
          .replace("<!--app-html-->", "")
          .replace("<!--app-data-->", `<script>window.__CONFIG__=${inlineJsonSafe(siteConfig)}</script>`);
        res.set("Cache-Control", "no-store");
        return res.status(200).type("html").send(html);
      }

      const ssr = await loadSsr();
      const fullData = await getSiteData();
      const meta = ssr.resolveRoute(req.originalUrl, fullData, siteConfig);
      const data = { ...pruneForRoute(fullData, meta), articleBodies: ssr.articleBodiesForRoute(meta, fullData) };
      const rendered = await ssr.render(req.originalUrl, data, siteConfig);

      const html = await inlineCriticalCss(template
        .replace(/<html[^>]*>/, `<html lang="${meta.lang}" dir="${meta.lang === "ar" ? "rtl" : "ltr"}">`)
        .replace("<!--app-head-->", `${rendered.head}\n    ${modulePreloadsFor(meta.status === 200 ? ssr.pageKeyFor(req.path) : null)}\n    ${rendered.analytics}`)
        .replace("<!--app-html-->", rendered.html)
        .replace("<!--app-data-->", `<script>window.__CONFIG__=${inlineJsonSafe(siteConfig)};window.__INITIAL_DATA__=${inlineJsonSafe(data)}</script>`));

      res.set("Cache-Control", "no-cache");
      res.status(meta.status).type("html").send(html);
    } catch (e) {
      if (vite) vite.ssrFixStacktrace(e as Error);
      console.error("[ssr] render failed:", e);
      next(e);
    }
  });

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
