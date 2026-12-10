// Builds the SEO implementation sheet for campaign 2 (articles 51-70) from the Markdown front matter:
// content/articles/campaign-2/implementation-sheet.csv (UTF-8 with BOM, opens directly in Excel).
// Run: node scripts/build-campaign-sheet.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'content', 'articles');
const OUT = path.join(SRC, 'campaign-2', 'implementation-sheet.csv');
const SITE = 'https://webwork-eg.com';

// Calendar week per article (see campaign-2/strategy.md).
const WEEK = { 51: 1, 61: 1, 53: 2, 62: 2, 54: 3, 63: 3, 59: 4, 69: 4, 56: 5, 66: 5, 60: 6, 64: 6, 52: 7, 68: 7, 55: 8, 70: 8, 58: 9, 65: 9, 57: 10, 67: 10 };
const SERVICE = { 51: 'Web design', 52: 'Web development + SEO', 53: 'SEO', 54: 'Media buying', 55: 'Graphic design', 56: 'Branding', 57: 'Motion graphics', 58: 'Marketing strategy', 59: 'Email marketing', 60: '360° VR', 61: 'Web design + Google Ads', 62: 'SEO + web development', 63: 'Digital marketing / Google Ads', 64: 'Mobile apps', 65: 'Branding', 66: 'Graphic design', 67: 'Content creation', 68: 'Marketing strategy', 69: 'Web development', 70: 'Content creation + SEO' };

// Prompts for regenerating each cover with an AI image model, if photographic covers are wanted later.
const PROMPT = {
  51: 'Photorealistic, premium corporate advertising photo: a modern Cairo clinic reception seen softly out of focus, foreground smartphone on a white desk showing a clean appointment-booking calendar UI, subtle blue medical accents, natural daylight, no people faces, no text, no logos, 3:2',
  52: 'Photorealistic close-up of a smartphone on a dark desk displaying a website loading instantly, light streaks suggesting speed, deep navy and electric blue palette, shallow depth of field, premium tech advertising look, no text, no logos, 3:2',
  53: 'Photorealistic flat-lay of neatly arranged e-commerce products (lamp, shoes, watch) on a dark navy surface with a glass magnifying lens over one product, soft studio lighting, premium retail advertising style, no text, no logos, 3:2',
  54: 'Photorealistic scene: a laptop showing a product page and a smartphone beside it showing a similar product ad, connected by a subtle glowing loop of light, dark navy desk, blue and warm orange accents, no text, no logos, 3:2',
  55: 'Photorealistic designer workspace: tablet displaying a consistent grid of colourful social media post designs, colour swatches and Arabic type specimens on paper nearby, overhead view, brand blue and orange palette, no readable text, no logos, 3:2',
  56: 'Photorealistic studio shot of old printed business cards fading on one side and fresh modern stationery with a clean abstract mark on the other, soft gradient navy background, premium branding agency style, no readable text, no real logos, 3:2',
  57: 'Photorealistic creative studio desk: printed script pages, a hand-drawn storyboard with four frames, and a monitor showing an animation timeline with keyframes, moody blue lighting with orange accents, no readable text, no logos, 3:2',
  58: 'Photorealistic boardroom table with printed bar charts and a tablet showing a comparison dashboard, a magnifying glass resting on one chart, navy and blue tones, premium consulting style, no readable text, no logos, 3:2',
  59: 'Photorealistic smartphone showing a shopping cart screen paused mid-checkout, beside it a floating email envelope and chat bubble rendered as soft 3D objects, dark navy background, warm orange highlight, no text, no logos, 3:2',
  60: 'Photorealistic wide interior of an elegant lighting showroom with crystal chandeliers glowing, overlaid by a subtle circular 360-degree panorama ring and small glowing hotspots, premium architectural photography, no people, no text, 3:2',
  61: 'Photorealistic laptop on a clean desk displaying a single focused landing page with one prominent call-to-action button, a phone beside it showing an ad card, navy and electric blue palette, no readable text, no logos, 3:2',
  62: 'Photorealistic split composition: an older website layout on a monitor on the left and a modern redesign on the right, thin glowing lines connecting matching sections, a calm upward-trending line above, navy tones, no readable text, 3:2',
  63: 'Photorealistic close-up of a hand clicking a mouse in front of a monitor showing an analytics dashboard with conversion checkmarks, subtle glowing path from cursor to counter, dark blue lighting, no readable text, no logos, 3:2',
  64: 'Photorealistic hand holding a smartphone showing a minimal app screen with one primary button, background shows sticky notes with feature ideas mostly blurred, startup studio feel, navy and violet tones, no readable text, no logos, 3:2',
  65: 'Photorealistic open brand guidelines book on a dark desk showing a logo clear-space diagram, colour swatches and Arabic and Latin type specimens, soft directional light, premium design studio style, no readable text, no real logos, 3:2',
  66: 'Photorealistic printed corporate company profile booklet beside a tablet showing the same layout, industrial project photos inside, navy and blue palette, premium B2B advertising style, no readable text, no real logos, 3:2',
  67: 'Photorealistic modern meeting room: laptop with an article, printed case study and a phone showing a professional social post arranged on a table leading toward two hands about to shake, blue tones, no readable text, no logos, 3:2',
  68: 'Photorealistic aerial dusk view of Cairo with the Nile, overlaid with subtle glowing icons for search, chat, video and shopping connected by thin lines, premium corporate advertising look, no text, no logos, 3:2',
  69: 'Photorealistic monitor showing a website health dashboard with green status checks and an uptime graph, a small metal wrench and gear on the desk, dark navy setting with blue and orange accents, no readable text, no logos, 3:2',
  70: 'Photorealistic product page mockup on a laptop showing a product photo, short description lines and a specification table, a pen resting on a notebook beside it, clean studio lighting, navy and blue accents, no readable text, no logos, 3:2',
};

function frontMatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const fm = {}; let key = null;
  for (const l of m[1].split(/\r?\n/)) {
    const kv = l.match(/^([a-z_]+):\s*(.*)$/);
    if (kv) { key = kv[1]; const v = kv[2].trim().replace(/^"|"$/g, ''); fm[key] = v === '' ? [] : v; continue; }
    const li = l.match(/^\s*-\s+(.*)$/);
    if (li && key) (fm[key] = Array.isArray(fm[key]) ? fm[key] : []).push(li[1].trim());
  }
  return { fm, body: src.slice(m[0].length) };
}

const rows = [];
for (const dir of ['batch-11', 'batch-12']) {
  for (const f of fs.readdirSync(path.join(SRC, dir)).filter(x => x.endsWith('.md')).sort()) {
    const n = parseInt(f, 10);
    const lang = f.endsWith('.ar.md') ? 'ar' : 'en';
    const raw = fs.readFileSync(path.join(SRC, dir, f), 'utf8');
    const { fm, body } = frontMatter(raw);
    const slug = lang === 'ar' ? fm.slug_ar : fm.slug_en;
    const url = `${SITE}${lang === 'ar' ? '/ar' : ''}/blog/${slug}`;
    const h1 = (body.match(/^# (.+)$/m) || [])[1] || '';
    const links = [...new Set([...body.matchAll(/\]\((\/[^)\s]+)\)/g)].map(m => m[1]))];
    const faqs = (body.split(/\n## (?:الأسئلة الشائعة|FAQ)\s*\n/)[1] || '').split(/\n## /)[0].match(/^### /gm)?.length || 0;
    const words = body.replace(/[#*|`>-]/g, ' ').split(/\s+/).filter(Boolean).length;
    rows.push({
      '#': n, Language: lang === 'ar' ? 'Arabic' : 'English', Service: SERVICE[n], 'Publish week': WEEK[n], Status: 'Ready (in PR, not yet live)',
      'Primary keyword': fm.primary_keyword, 'Secondary keywords': (fm.secondary_keywords || []).join(' | '), 'Search intent': fm.search_intent,
      'Search volume': 'Not measured (fill from Keyword Planner)', 'Keyword difficulty': 'Not measured',
      'SEO title': fm.meta_title, 'Title length': fm.meta_title.length, 'Meta description': fm.meta_description, 'Description length': fm.meta_description.length,
      H1: h1, Slug: slug, URL: url, 'Breadcrumb title': fm.breadcrumb, 'OG title': fm.og_title, 'OG description': fm.og_description,
      'Target service page': SITE + encodeURI(fm.target_service_page), 'Internal links in article': links.join(' | '),
      'External sources': (fm.external_sources || []).join(' | '), 'Schema': fm.schema, 'FAQ count': faqs, 'Approx. words': words,
      'Image file': path.basename(fm.cover), 'Image URL': SITE + fm.cover, 'Image ALT': fm.image_alt, 'Image title': fm.image_title, 'Image caption': fm.image_caption,
      'Image placement': 'Featured image (top of article, Open Graph image)', 'AI photo prompt (optional regeneration)': PROMPT[n],
    });
  }
}
rows.sort((a, b) => a['Publish week'] - b['Publish week'] || (a.Language === 'Arabic' ? -1 : 1));
const cols = Object.keys(rows[0]);
const esc = v => { const s = String(v ?? ''); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
fs.writeFileSync(OUT, '﻿' + [cols.join(','), ...rows.map(r => cols.map(c => esc(r[c])).join(','))].join('\r\n'));
console.log(`${rows.length} rows -> ${path.relative(ROOT, OUT)}`);
for (const r of rows) console.log(r['#'], r.Language.slice(0, 2), 'title', r['Title length'], 'desc', r['Description length'], 'faq', r['FAQ count'], 'words', r['Approx. words'], 'links', r['Internal links in article'].split(' | ').length);
