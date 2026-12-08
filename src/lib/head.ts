// Builds the server-rendered <head> tags for a route.
import type { RouteMeta } from './seo.ts';
import type { SiteConfig } from './siteConfig.ts';

const esc = (s: string) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** JSON safe to inline inside <script>. */
export const inlineJson = (v: unknown) =>
  JSON.stringify(v).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

export function renderHead(meta: RouteMeta, cfg: SiteConfig): string {
  const tags: string[] = [];
  tags.push(`<title>${esc(meta.title)}</title>`);
  tags.push(`<meta name="description" content="${esc(meta.description)}" />`);
  tags.push(`<meta name="robots" content="${esc(meta.robots)}" />`);
  if (meta.canonical) tags.push(`<link rel="canonical" href="${esc(meta.canonical)}" />`);
  const a = meta.alternates;
  if (a.en) tags.push(`<link rel="alternate" hreflang="en" href="${esc(a.en)}" />`);
  if (a.ar) tags.push(`<link rel="alternate" hreflang="ar" href="${esc(a.ar)}" />`);
  if (a.xDefault) tags.push(`<link rel="alternate" hreflang="x-default" href="${esc(a.xDefault)}" />`);

  const ogUrl = meta.canonical || cfg.siteUrl + encodeURI(meta.path);
  tags.push(
    `<meta property="og:type" content="${meta.ogType}" />`,
    `<meta property="og:site_name" content="${meta.lang === 'ar' ? 'ويب وورك' : 'Webwork'}" />`,
    `<meta property="og:locale" content="${meta.lang === 'ar' ? 'ar_EG' : 'en_US'}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(ogUrl)}" />`,
    `<meta property="og:image" content="${esc(meta.ogImage)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${esc(meta.ogImage)}" />`,
  );
  if (meta.preloadImage) {
    tags.push(`<link rel="preload" as="image" href="${esc(meta.preloadImage)}" fetchpriority="high" />`);
  }
  for (const ld of meta.jsonLd) {
    tags.push(`<script type="application/ld+json">${inlineJson(ld)}</script>`);
  }
  return tags.join('\n    ');
}

/**
 * GA4 + Microsoft Clarity, loaded after the page is interactive so they never block rendering.
 * Nothing is emitted while the IDs are unset (TODO).
 */
export function renderAnalytics(cfg: SiteConfig): string {
  if (!cfg.ga4Id && !cfg.clarityId) return '';
  const ga = cfg.ga4Id
    ? `window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',${inlineJson(cfg.ga4Id)});` +
      `add('https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(${inlineJson(cfg.ga4Id)}));`
    : '';
  const clarity = cfg.clarityId
    ? `window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};add('https://www.clarity.ms/tag/'+encodeURIComponent(${inlineJson(cfg.clarityId)}));`
    : '';
  return `<script>(function(){function add(s){var e=document.createElement('script');e.async=true;e.src=s;document.head.appendChild(e)}function go(){${ga}${clarity}}if(document.readyState==='complete'){setTimeout(go,0)}else{addEventListener('load',function(){(window.requestIdleCallback||setTimeout)(go)})}})();</script>`;
}
