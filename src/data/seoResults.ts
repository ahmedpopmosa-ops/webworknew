// SEO portfolio: Google Search Console "Performance" screenshots of client sites we work on.
// Figures are copied from the screenshots (web search, last 16 months as of Dec 2026) — update both together.
const images = import.meta.glob('../assets/seo/*.webp', { query: '?url', import: 'default', eager: true }) as Record<string, any>;
const img = (name: string) => {
  const key = Object.keys(images).find(k => k.endsWith(`/${name}.webp`));
  const m = key ? images[key] : '';
  return typeof m === 'string' ? m : (m?.default || '');
};

export interface SeoResult {
  domain: string;
  url: string;
  portfolioSlug?: string;
  clicks: string;
  impressions: string;
  position: string;
  periodEn: string;
  periodAr: string;
  img: string;
}

const P16 = { periodEn: 'Last 16 months', periodAr: 'آخر 16 شهرًا' };

export const seoResults: SeoResult[] = [
  { domain: 'clh-eg.com', url: 'https://clh-eg.com/', portfolioSlug: 'clh-egypt', clicks: '4.45K', impressions: '208K', position: '9', ...P16, img: img('clh-eg') },
  { domain: 'safalighting.com', url: 'https://safalighting.com/', portfolioSlug: 'safa-lighting', clicks: '88.6K', impressions: '6.35M', position: '7.1', ...P16, img: img('safalighting') },
  { domain: 'checkautocare.com', url: 'https://checkautocare.com/', clicks: '116', impressions: '12K', position: '4.3', periodEn: 'Since Sep 2026', periodAr: 'منذ سبتمبر 2026', img: img('checkautocare') },
  { domain: 'egyptianspanish.com', url: 'https://egyptianspanish.com/', portfolioSlug: 'egyptian-spanish', clicks: '635', impressions: '162K', position: '14.5', ...P16, img: img('egyptianspanish') },
];
