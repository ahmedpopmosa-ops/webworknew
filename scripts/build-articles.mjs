// Builds src/data/articlesData.ts from the Markdown articles in content/articles/batch-*/.
// Run: node scripts/build-articles.mjs
//
// What it does to each article before it goes on the site:
// - Keeps the body; moves the bold answer paragraph to the excerpt and the FAQ section to `faqs`.
// - Drops the editorial parts: the JSON-LD reference block and the image brief.
// - Replaces placeholders that must not show to visitors:
//   price/time blanks -> "quoted per project" wording, [WHATSAPP_LINK] -> __WA__ (filled at runtime
//   with the configured WhatsApp number), and removes [SOURCE NEEDED] / [REAL CLIENT RESULT] markers.
// The source Markdown files are never modified, so placeholders can still be filled there later.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'content', 'articles');
const OUT = path.join(ROOT, 'src', 'data', 'articlesData.ts');

const PUBLISHED_ISO = process.env.ARTICLES_DATE || '2026-12-08';
const AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const arDate = iso => { const [y, m, d] = iso.split('-').map(Number); return `${d} ${AR_MONTHS[m - 1]} ${y}`; };

// Publishing priority (highest commercial intent first); also the order on the blog page.
// Campaign 2 (51-70, single-language articles) goes first, in its publishing-calendar order.
// Campaign 4 (101-150) comes first, rotating between services (see campaign-4/strategy.md).
// Campaign 3 (71-100) follows, paired by publishing week (see campaign-3/strategy.md).
const ORDER = [101, 114, 123, 128, 134, 141, 145, 149, 150, 106, 138, 148, 102, 115, 124, 129, 135, 142, 146, 139, 103, 119, 126, 131, 136, 143, 147, 140, 104, 116, 120, 130, 137, 144, 105, 117, 121, 132, 107, 118, 122, 133, 108, 125, 109, 127, 112, 113, 110, 111, 71, 86, 75, 89, 78, 93, 73, 91, 81, 94, 84, 96, 76, 90, 79, 92, 72, 88, 83, 95, 77, 87, 80, 98, 82, 99, 74, 97, 85, 100, 51, 61, 53, 62, 54, 63, 59, 69, 56, 66, 60, 64, 52, 68, 55, 70, 58, 65, 57, 67, 1, 9, 16, 28, 42, 7, 46, 30, 10, 11, 22, 29, 43, 3, 4, 35, 8, 12, 33, 44, 18, 19, 48, 50, 13, 31, 14, 32, 36, 37, 38, 34, 2, 6, 5, 17, 45, 47, 49, 39, 40, 15, 20, 21, 23, 24, 26, 27, 25, 41];

// Cover photos already used on the site, checked to contain no people.
const U = id => `https://images.unsplash.com/photo-${id}?w=1200&auto=format&fit=crop&q=80`;
const IMG = {
  laptopCharts: U('1460925895917-afdab827c52f'), desk: U('1499951360447-b19be8fe80f5'), designLaptop: U('1507238691740-187a5b1d37b8'),
  code: U('1555066931-4365d14bab8c'), screens: U('1547658719-da2b51169166'), office: U('1497366216548-37526070297c'),
  towers: U('1486406146926-c627a92ad1ab'), building: U('1565043589221-1a6fd9ae45c7'), openShop: U('1472851294608-062f824d29cc'),
  monitors: U('1542744094-3a31f272c490'), dashboard: U('1504868584819-f8e8b4b6d7e3'), analytics: U('1551288049-bebda4e38f71'),
  network: U('1558494949-ef010cbdcc31'), marketingTiles: U('1557838923-2985c318be48'), phoneApps: U('1512941937669-90a1b58e7e9c'),
  codeScreen: U('1581094794329-c8112a89af12'), whiteDesk: U('1542435503-956c469947f6'), lamp: U('1513506003901-1e6a229e2d15'),
  retro: U('1550745165-9bc0b252726f'),
};
const COVER = {
  1: 'laptopCharts', 2: 'desk', 3: 'designLaptop', 4: 'code', 5: 'screens', 6: 'office', 7: 'towers', 8: 'building',
  9: 'openShop', 10: 'monitors', 11: 'phoneApps', 12: 'openShop', 13: 'analytics', 14: 'desk',
  15: 'dashboard', 16: 'laptopCharts', 17: 'analytics', 18: 'towers', 19: 'phoneApps', 20: 'code', 21: 'screens', 22: 'monitors',
  23: 'network', 24: 'network', 25: 'codeScreen', 26: 'dashboard', 27: 'network',
  28: 'marketingTiles', 29: 'analytics', 30: 'laptopCharts', 31: 'phoneApps', 32: 'dashboard', 33: 'phoneApps',
  34: 'marketingTiles', 35: 'office', 36: 'phoneApps', 37: 'phoneApps', 38: 'analytics',
  39: 'marketingTiles', 40: 'designLaptop', 41: 'codeScreen',
  42: 'phoneApps', 43: 'screens', 44: 'codeScreen', 45: 'code',
  46: 'whiteDesk', 47: 'lamp', 48: 'retro', 49: 'monitors', 50: 'office',
};

const CATEGORY = svc => {
  if (/360-vr/.test(svc)) return { ar: 'الجولات الافتراضية 360', en: '360° VR' };
  if (/branding|هوية|motion-graphic/.test(svc)) return { ar: 'التصميم والهوية البصرية', en: 'Branding & Design' };
  if (/content-creation/.test(svc)) return { ar: 'صناعة المحتوى', en: 'Content Creation' };
  if (/email-marketing/.test(svc)) return { ar: 'التسويق بالبريد الإلكتروني', en: 'Email Marketing' };
  if (/خدمات-سيو|seo/.test(svc)) return { ar: 'السيو والظهور في البحث', en: 'SEO & Growth' };
  if (/تصميم-متجر|ecommerce/.test(svc)) return { ar: 'المتاجر الإلكترونية', en: 'E-commerce & Web Design' };
  if (/تصميم-مواقع|web-design/.test(svc)) return { ar: 'تصميم وتطوير المواقع', en: 'Web Design & Dev' };
  if (/تطبيقات|mobile-apps/.test(svc)) return { ar: 'برمجة التطبيقات', en: 'Apps & Web Development' };
  if (/هوية|branding/.test(svc)) return { ar: 'الهوية البصرية', en: 'Branding & Digital Marketing' };
  return { ar: 'التسويق الرقمي', en: 'Digital Marketing' };
};

function frontMatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const fm = {}; let key = null;
  for (const line of m[1].split(/\r?\n/)) {
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (kv) { key = kv[1]; const v = kv[2].trim().replace(/^"|"$/g, ''); fm[key] = v === '' ? [] : v; continue; }
    const li = line.match(/^\s*-\s+(.*)$/);
    if (li && key) (fm[key] = Array.isArray(fm[key]) ? fm[key] : []).push(li[1].trim().replace(/^"|"$/g, ''));
  }
  return { fm, body: src.slice(m[0].length) };
}

const leftovers = [];
function clean(text, lang, where) {
  const ar = lang === 'ar';
  let s = text
    .replace(/\(\[WHATSAPP_LINK\]\?text=([^)]*)\)/g, (_, t) => `(__WA__?text=${encodeURIComponent(t.trim())})`)
    .replace(/\[WHATSAPP_LINK\]/g, '__WA__')
    .replace(/ ?\[(نتيجة حقيقية لعميل|REAL CLIENT RESULT)\]/g, '')
    .replace(/ ?\[(مصدر مطلوب|SOURCE NEEDED)[^\]]*\]/g, '')
    // Company facts nobody has confirmed yet: drop the whole sentence, never show the blank.
    .replace(/^تأسست ويب وورك عام \[سنة التأسيس\][^\n]*\n?/gm, '').replace(/^Webwork was founded in \[FOUNDING YEAR\][^\n]*\n?/gm, '')
    .replace(/ ?\[(سنة التأسيس|عدد المشاريع|FOUNDING YEAR|YEAR FOUNDED|NUMBER OF PROJECTS)\]/g, '')
    // Phrases that need their own wording once the blank goes.
    .replace(/usually takes \[TIMELINE: ___ weeks\]/g, 'usually takes a few weeks')
    .replace(/تتراوح عادة بين \[المدة: ___ أسابيع\]/g, 'تستغرق عادة عدة أسابيع')
    .replace(/أقل من \[السعر يبدأ من ___ جنيه\]؟/g, 'محدودة؟').replace(/below \[PRICE FROM ___ EGP\]\?/g, 'limited?')
    .replace(/رواتب \[___ جنيه شهريًا لكل وظيفة\]/g, 'رواتب كل وظيفة شهريًا').replace(/Salaries \[___ EGP per month per role\]/g, 'Monthly salaries for each role')
    .replace(/ ?\[(BUDGET: ___ EGP|الميزانية: ___ جنيه)\](?=[.\s]*$)/gm, '')
    .replace(/: \[(BUDGET: ___ EGP|الميزانية: ___ جنيه)\]\./g, '.')
    .replace(/\[BUDGET: ___ EGP\]( per month for testing| per platform)/g, (_, t) => t.includes('testing') ? 'a monthly testing budget set with you' : 'a set amount per platform')
    .replace(/\[الميزانية: ___ جنيه\] (شهريًا للاختبار|لكل منصة)/g, (_, t) => t.includes('للاختبار') ? 'ميزانية اختبار شهرية نحددها معك' : 'مبلغ محدد لكل منصة')
    .replace(/\[(BUDGET: ___ EGP|الميزانية: ___ جنيه)\]/g, (_, t) => t.startsWith('B') ? 'set per project' : 'حسب المشروع')
    .replace(/\[(TIMELINE|المدة): ___[^\]]*\]/g, (_, t) => t === 'TIMELINE' ? 'depends on scope' : 'حسب حجم المشروع')
    // "starts from [blank]" reads badly once the blank is replaced, so rewrite the whole phrase.
    .replace(/(يبدأ|تبدأ) (عادة )?من \[[^\[\]]*___[^\[\]]*\]/g, 'يُحدد سعره حسب المتطلبات')
    .replace(/retainer (starts?|starting) (at|from) \[[^\[\]]*___[^\[\]]*\]/gi, 'retainer or quoted per project')
    .replace(/(starts?|starting) (at|from) \[[^\[\]]*___[^\[\]]*\]/gi, 'is quoted per project')
    .replace(/\[([^\[\]]*___[^\[\]]*)\](?!\()/g, (_, inner) => /جنيه|EGP|%|سعر|PRICE|BUDGET|ميزانية/i.test(inner)
      ? (ar ? 'حسب المتطلبات (اطلب عرض سعر)' : 'quoted per project')
      : (ar ? 'حسب حجم المشروع' : 'depends on scope'))
    .replace(/[ \t]+\r?$/gm, '');
  // Duration cells and estimates with a blank: say it depends instead of showing X.
  s = s.replace(/\| _{3} (أسبوع|أسابيع) \|/g, '| حسب المزايا |').replace(/\| _{3} weeks \|/g, '| depends on features |')
    .replace(/_{3} يوم تقريبًا/g, 'عدة أيام عادةً').replace(/roughly _{3} days/g, 'usually a few days');
  // Blanks outside brackets (e.g. "خلال ___ أسبوع", "EGP ___"): replace with neutral wording.
  s = s.replace(/(?:EGP\s*)?_{3}(?:\s*(?:جنيه|EGP))?/g, m => /جنيه|EGP/.test(m) ? (ar ? 'X جنيه' : 'EGP X') : 'X');
  if (/_{3}|\[[A-Z_ ]{4,}\](?!\()/.test(s)) leftovers.push(where);
  return s.trim();
}

function parse(file, lang) {
  const raw = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const { fm, body } = frontMatter(raw);
  let b = body.replace(/\n---\s*\n+## JSON-LD[\s\S]*$/, '').replace(/\n## JSON-LD[\s\S]*$/, '');
  b = b.replace(/\n## (موجز الصور|Image brief)[\s\S]*$/, '');
  const h1 = (b.match(/^# (.+)$/m) || [])[1].trim();
  b = b.replace(/^# .+\n+/m, '').trimStart();
  let excerpt = '';
  const ans = b.match(/^\*\*([\s\S]+?)\*\*\s*\n/);
  if (ans) { excerpt = ans[1].trim(); b = b.slice(ans[0].length); }
  const faqs = [];
  b = b.replace(/\n## (الأسئلة الشائعة|FAQ)\s*\n([\s\S]*?)(?=\n## )/, (_, __, sec) => {
    for (const part of sec.split(/^### /m).filter(p => p.trim())) {
      const [q, ...rest] = part.split('\n');
      faqs.push({ question: clean(q, lang, file), answer: clean(rest.join('\n').trim().replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'), lang, file) });
    }
    return '\n';
  });
  return { fm, h1, excerpt: clean(excerpt, lang, file), content: clean(b, lang, file), faqs };
}

// Year rule for titles: a year shown in the H1, the <title>, the meta description, the answer
// paragraph or an H2/H3 is the year of the post's dateModified (front matter `updated`, else
// `published`, else PUBLISHED_ISO). Titles then always match the dates shown on the post, and
// follow automatically when an article is updated in a new year. Body sentences are not touched.
const YEAR_RE = /\b20(2[4-9]|3\d)\b/g;
const withYear = (s, year) => (typeof s === 'string' ? s.replace(YEAR_RE, year) : s);
const headingsWithYear = (md, year) => md.replace(/^(#{1,3} .*)$/gm, l => l.replace(YEAR_RE, year));

const items = [];
for (const dir of fs.readdirSync(SRC).filter(d => d.startsWith('batch-')).sort()) {
  for (const f of fs.readdirSync(path.join(SRC, dir)).filter(f => /\.(ar|en)\.md$/.test(f))) {
    const lang = f.endsWith('.ar.md') ? 'ar' : 'en';
    const n = parseInt(f, 10);
    const { fm, h1, excerpt, content, faqs } = parse(path.join(SRC, dir, f), lang);
    const words = +fm.word_count || content.split(/\s+/).length;
    const iso = typeof fm.published === 'string' && fm.published ? fm.published : PUBLISHED_ISO;
    const year = ((typeof fm.updated === 'string' && fm.updated) || iso).slice(0, 4);
    items.push({
      n,
      id: `article-${n}-${lang}`,
      slug: lang === 'ar' ? fm.slug_ar : fm.slug_en,
      // Campaign 2 articles have no translation, so there is no alternate.
      alternateSlug: (lang === 'ar' ? fm.slug_en : fm.slug_ar) || '',
      // Shared by the EN and AR file of the same article (same number, both slugs in the front
      // matter). Drives hreflang. Empty for single-language articles. See translation-pairs.md.
      translationKey: fm.slug_en && fm.slug_ar ? `article-${n}` : '',
      lang,
      title: withYear(h1, year),
      h1: withYear(h1, year),
      excerpt: withYear(excerpt || fm.meta_description, year),
      content: headingsWithYear(content, year),
      category: CATEGORY(fm.target_service_page || ''),
      servicePage: fm.target_service_page || '',
      ...(typeof fm.updated === 'string' && fm.updated ? { updatedAt: fm.updated } : {}),
      author: { name: lang === 'ar' ? 'فريق ويب وورك' : 'Webwork Team', role: '', avatar: '/logo.png' },
      // Front matter `author: <slug>` (src/data/authors.ts); falls back to the Webwork team.
      ...(typeof fm.author === 'string' && fm.author ? { authorSlug: fm.author } : {}),
      publishedAt: lang === 'ar' ? arDate(iso) : iso,
      readTime: lang === 'ar' ? `${Math.max(1, Math.round(words / 200))} دقائق قراءة` : `${Math.max(1, Math.round(words / 200))} min read`,
      coverImage: (typeof fm.cover === 'string' && fm.cover) || IMG[COVER[n]] || IMG.laptopCharts,
      coverAlt: typeof fm.image_alt === 'string' ? fm.image_alt : undefined,
      focusKeyword: fm.primary_keyword || '',
      secondaryKeywords: Array.isArray(fm.secondary_keywords) ? fm.secondary_keywords : [],
      longTailKeywords: [],
      seoTitle: withYear(fm.meta_title || '', year),
      seoDescription: withYear(fm.meta_description || '', year),
      canonicalUrl: '',
      faqs: faqs.map(f => ({ ...f, question: withYear(f.question, year) })),
      images: [],
    });
  }
}
items.sort((a, b) => ORDER.indexOf(a.n) - ORDER.indexOf(b.n) || (a.lang === 'ar' ? -1 : 1));
// Bodies go to a separate module (server) and to public/article-bodies/<id>.json (browser), so the
// client bundle only carries titles, excerpts and metadata. See src/lib/articleBodies.ts.
const bodies = {};
const BODY_DIR = path.join(ROOT, 'public', 'article-bodies');
fs.rmSync(BODY_DIR, { recursive: true, force: true });
fs.mkdirSync(BODY_DIR, { recursive: true });
const out = items.map(({ n, content, faqs, secondaryKeywords, ...rest }) => {
  bodies[rest.id] = { content, faqs, secondaryKeywords };
  fs.writeFileSync(path.join(BODY_DIR, `${rest.id}.json`), JSON.stringify(bodies[rest.id]));
  return { ...rest, secondaryKeywords: [], content: '', faqs: [] };
});
fs.writeFileSync(path.join(ROOT, 'src', 'data', 'articleBodies.ts'),
  `// GENERATED by scripts/build-articles.mjs. Server-side only (imported by src/entry-server.tsx).\nimport type { ArticleBody } from '../lib/articleBodies.ts';\n\nexport const articleBodies: Record<string, ArticleBody> = ${JSON.stringify(bodies)};\n`);

// Mapping file for review: EN slug <-> AR slug for every translated article.
{
  const pairs = new Map();
  for (const it of items) if (it.translationKey) (pairs.get(it.translationKey) || pairs.set(it.translationKey, {}).get(it.translationKey))[it.lang] = it.slug;
  const singles = items.filter(it => !it.translationKey);
  const rows = [...pairs].sort((a, b) => parseInt(a[0].slice(8)) - parseInt(b[0].slice(8)))
    .map(([k, p]) => `| ${k} | /blog/${p.en} | /ar/blog/${p.ar} |`);
  fs.writeFileSync(path.join(SRC, 'translation-pairs.md'),
    `<!-- GENERATED by scripts/build-articles.mjs. Do not edit; edit the article front matter. -->\n# Blog translation pairs (hreflang)\n\n` +
    `A pair is an English and an Arabic file with the same article number whose front matter lists both slug_en and slug_ar. ` +
    `Only these pairs get hreflang alternates (en, ar, x-default -> English), in sitemap.xml and in each page's <head>.\n\n` +
    `## Confirmed pairs (${rows.length})\n\n| translationKey | English | Arabic |\n|---|---|---|\n${rows.join('\n')}\n\n` +
    `## Single-language articles (${singles.length}, no alternates)\n\n` +
    `Campaign 2 (51-70), campaign 3 (71-100) and campaign 4 (101-150, Arabic only) were written as separate topics per language. None of them is a translation of another, ` +
    `so none is paired. To pair one later, write the translation and put both slugs in both files' front matter.\n\n` +
    singles.sort((a, b) => a.n - b.n).map(it => `- ${it.n} (${it.lang}): ${it.lang === 'ar' ? '/ar/blog/' : '/blog/'}${it.slug}`).join('\n') + '\n');
}

const header = `// GENERATED by scripts/build-articles.mjs from content/articles/. Do not edit by hand; edit the Markdown and re-run the script.\nimport type { BlogPostItem } from './blogData.ts';\n\n`;
fs.writeFileSync(OUT, header + `export const articlePosts: (BlogPostItem & { lang: 'ar' | 'en'; alternateSlug: string; translationKey: string; coverAlt?: string })[] = ${JSON.stringify(out, null, 2)};\n`);
console.log(`${out.length} posts -> ${path.relative(ROOT, OUT)}`);
if (leftovers.length) console.log('Placeholders still present in:', [...new Set(leftovers)].join(', '));
