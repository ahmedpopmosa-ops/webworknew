// Merges the static content shipped in src/data with what editors change in the CMS.
// Used by both server rendering (pages, head tags, sitemap, llms.txt) and the browser.
import { servicesData } from '../data/servicesData.ts';
import { ServiceDetail, ServiceFAQ } from '../data/types.ts';
import { portfolioData } from '../data/portfolio.ts';
import { blogPosts, BlogPostItem } from '../data/blogData.ts';
import { articlePosts } from '../data/articlesData.ts';
import { whatsappLink } from './siteConfig.ts';
import { landingDefaults } from '../data/landings.ts';
import { getArticleBody } from './articleBodies.ts';
import { authors, DEFAULT_AUTHOR, Author } from '../data/authors.ts';
import { blogCategories, BlogCategory } from '../data/blogCategories.ts';
import { stockPhotoAlt } from '../data/stockPhotos.ts';
import type { SiteData, PortfolioRow, PostRow } from './siteData.tsx';

// ---------- text helpers ----------
export function plainText(md: string = ''): string {
  return md
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~|-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function truncate(text: string = '', max = 155): string {
  const t = plainText(text);
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.،:;-]+$/, '') + '…';
}

export const nonEmpty = (v?: string | null) => (v && v.trim() ? v.trim() : '');

export function slugify(s: string) {
  return s.toLowerCase().normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/[\s_]+/g, '-').replace(/-+/g, '-');
}

// ---------- services ----------
export interface ServiceOverride {
  metaTitleEn?: string; metaTitleAr?: string;
  metaDescriptionEn?: string; metaDescriptionAr?: string;
  h1En?: string; h1Ar?: string;
  /** 40–60 words: what it is, who it is for, how much, how long */
  answerEn?: string; answerAr?: string;
  /** e.g. "Starts from EGP ___" / "يبدأ من ___ جنيه" */
  priceEn?: string; priceAr?: string;
  deliveryEn?: string; deliveryAr?: string;
  /** portfolio slugs, up to 3 */
  relatedPortfolio?: string[];
  /** when non-empty, replaces the built-in FAQ list */
  faqs?: ServiceFAQ[];
  whatsappEn?: string; whatsappAr?: string;
  imageAltEn?: string; imageAltAr?: string;
  /** Arabic landing pages only: optional English counterpart path for hreflang, e.g. /services/web-design */
  enAlternate?: string;
}

export interface ServiceView extends Omit<ServiceDetail, 'h1En' | 'h1Ar'>, Omit<ServiceOverride, 'faqs'> {
  h1En: string; h1Ar: string;
  kind: 'service' | 'landing';
  updatedAt?: string | null;
}

const DEFAULT_WHATSAPP: Record<string, { en: string; ar: string }> = {
  'web-design': { en: 'Hello, I would like a quote for a website design', ar: 'مرحبًا، عايز عرض سعر لتصميم موقع إلكتروني' },
  'seo-optimization': { en: 'Hello, I would like a quote for SEO services', ar: 'مرحبًا، عايز عرض سعر لخدمات السيو' },
  'digital-marketing': { en: 'Hello, I would like a quote for digital marketing', ar: 'مرحبًا، عايز عرض سعر للتسويق الرقمي' },
  'media-buying': { en: 'Hello, I would like a quote for Facebook & Google ads management', ar: 'مرحبًا، عايز عرض سعر لإدارة إعلانات فيسبوك وجوجل' },
  'mobile-apps': { en: 'Hello, I would like a quote for a mobile app', ar: 'مرحبًا، عايز عرض سعر لتصميم تطبيق موبايل' },
  'branding': { en: 'Hello, I would like a quote for a brand identity', ar: 'مرحبًا، عايز عرض سعر لتصميم هوية بصرية' },
};

/** Default related portfolio items per service (editable in the CMS). */
const DEFAULT_RELATED: Record<string, string[]> = {
  'web-design': ['folkoro', 'catchy-adv', 'saudisoft-localization'],
  'seo-optimization': ['egyptian-spanish', 'softprimes', 'xpert'],
  'digital-marketing': ['saraya-marketing', 'catchy-adv', 'power-ride-sports'],
  'media-buying': ['saraya-marketing', 'catchy-adv', 'power-ride-sports'],
  'mobile-apps': ['qapool', 'softprimes', 'nexara'],
  'branding': ['catchy-adv', 'cepurity', 'folkoro'],
  '360-vr': ['safa-lighting'],
  'e-commerce': ['clh-egypt', 'safa-lighting', 'jolie-gold'],
};

function overrideFor(data: SiteData, slug: string): { o: ServiceOverride; updatedAt?: string | null } {
  const row = data.services.find(s => s.slug === slug);
  return { o: (row?.data as ServiceOverride) || {}, updatedAt: row?.updatedAt };
}

function mergeService(base: ServiceDetail, kind: ServiceView['kind'], o: ServiceOverride, updatedAt?: string | null): ServiceView {
  const wa = DEFAULT_WHATSAPP[base.slug];
  return {
    ...base,
    kind,
    ...Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v !== null && v !== undefined)),
    faqs: o.faqs && o.faqs.filter(f => f.qEn || f.qAr).length ? o.faqs.filter(f => f.qEn || f.qAr) : base.faqs,
    relatedPortfolio: o.relatedPortfolio?.filter(Boolean).length ? o.relatedPortfolio.filter(Boolean) : DEFAULT_RELATED[base.slug] || [],
    whatsappEn: nonEmpty(o.whatsappEn) || wa?.en || `Hello, I would like a quote for ${base.titleEn}`,
    whatsappAr: nonEmpty(o.whatsappAr) || wa?.ar || `مرحبًا، عايز عرض سعر لخدمة ${base.titleAr}`,
    updatedAt,
  } as ServiceView;
}

export function getServices(data: SiteData): ServiceView[] {
  return Object.values(servicesData).map(base => {
    const { o, updatedAt } = overrideFor(data, base.slug);
    return mergeService(base, 'service', o, updatedAt);
  });
}

export function getService(data: SiteData, slug: string): ServiceView | null {
  const base = servicesData[slug];
  if (!base) return null;
  const { o, updatedAt } = overrideFor(data, slug);
  return mergeService(base, 'service', o, updatedAt);
}

// ---------- Arabic landing pages (/ar/<arabic-slug>) ----------
export interface LandingDef {
  slug: string; // decoded Arabic slug
  titleAr: string;
  whatsappAr: string;
  relatedKey: string;
}

export const AR_LANDINGS: LandingDef[] = [
  { slug: 'تصميم-مواقع-القاهرة', titleAr: 'تصميم مواقع في القاهرة', whatsappAr: 'مرحبًا، عايز عرض سعر لتصميم موقع إلكتروني', relatedKey: 'web-design' },
  { slug: 'تصميم-متجر-الكتروني', titleAr: 'تصميم متجر إلكتروني', whatsappAr: 'مرحبًا، عايز عرض سعر لتصميم متجر إلكتروني', relatedKey: 'e-commerce' },
  { slug: 'خدمات-سيو', titleAr: 'خدمات سيو', whatsappAr: 'مرحبًا، عايز عرض سعر لخدمات السيو', relatedKey: 'seo-optimization' },
  { slug: 'ادارة-اعلانات-فيسبوك-جوجل', titleAr: 'إدارة إعلانات فيسبوك وجوجل', whatsappAr: 'مرحبًا، عايز عرض سعر لإدارة إعلانات فيسبوك وجوجل', relatedKey: 'media-buying' },
  { slug: 'تصميم-تطبيقات', titleAr: 'تصميم تطبيقات الموبايل', whatsappAr: 'مرحبًا، عايز عرض سعر لتصميم تطبيق موبايل', relatedKey: 'mobile-apps' },
  { slug: 'تصميم-هوية-بصرية', titleAr: 'تصميم هوية بصرية', whatsappAr: 'مرحبًا، عايز عرض سعر لتصميم هوية بصرية', relatedKey: 'branding' },
];

export function getLanding(data: SiteData, slug: string): ServiceView | null {
  const def = AR_LANDINGS.find(l => l.slug === slug);
  if (!def) return null;
  const { o, updatedAt } = overrideFor(data, def.slug);
  // Default copy lives in src/data/landings.ts; anything written in the CMS overrides it.
  const d = landingDefaults(def.slug);
  const base: ServiceDetail = {
    slug: def.slug,
    titleEn: def.titleAr, titleAr: def.titleAr,
    descEn: '', descAr: '',
    h1En: d?.h1Ar || def.titleAr, h1Ar: d?.h1Ar || def.titleAr,
    introEn: d?.introAr || [], introAr: d?.introAr || [],
    features: d?.features || [], process: d?.process || [],
    benefitsEn: d?.benefitsAr || [], benefitsAr: d?.benefitsAr || [],
    whyUsEn: d?.whyUsAr || [], whyUsAr: d?.whyUsAr || [],
    faqs: d?.faqs || [],
    img: '',
  };
  const view = mergeService(base, 'landing', o, updatedAt);
  if (d) {
    if (!nonEmpty(view.answerAr)) view.answerAr = d.answerAr;
    if (!nonEmpty(view.metaTitleAr)) view.metaTitleAr = d.metaTitleAr;
    if (!nonEmpty(view.metaDescriptionAr)) view.metaDescriptionAr = d.metaDescriptionAr;
  }
  if (!o.relatedPortfolio?.length) view.relatedPortfolio = DEFAULT_RELATED[def.relatedKey] || [];
  if (!nonEmpty(o.whatsappAr)) view.whatsappAr = def.whatsappAr;
  return view;
}

/** Service key an article's target page belongs to: /services/x and /ar/services/x -> x, an Arabic landing -> its relatedKey. */
export function serviceKeyOfPath(p?: string): string {
  if (!p) return '';
  const m = p.match(/^(?:\/ar)?\/services\/([^/?#]+)/);
  if (m) return m[1];
  const slug = decodeURIComponent(p).replace(/^\/ar\//, '').replace(/\/$/, '');
  return AR_LANDINGS.find(l => l.slug === slug)?.relatedKey || '';
}

/** Articles in one language that support a service, in blog order (highest priority first). */
export function getRelatedPosts(data: SiteData, service: ServiceView, lang: 'ar' | 'en', limit = 6): PostView[] {
  const key = service.kind === 'landing' ? AR_LANDINGS.find(l => l.slug === service.slug)?.relatedKey || '' : service.slug;
  if (!key) return [];
  // An online store is a kind of website, so the web design page also lists e-commerce articles.
  const keys = key === 'web-design' ? ['web-design', 'e-commerce'] : [key];
  return getPosts(data).filter(p => p.lang === lang && keys.includes(serviceKeyOfPath(p.servicePage))).slice(0, limit);
}

/** A landing page is indexable only once its copy has been written in the CMS. */
export const landingHasContent = (s: ServiceView) => !!nonEmpty(s.answerAr);

export const landingPath = (slug: string) => `/ar/${slug}`;

// ---------- portfolio ----------
export interface PortfolioView {
  slug: string;
  name: string;
  cat: string;
  url: string;
  img: string;
  altEn: string;
  altAr: string;
  descriptionEn: string;
  descriptionAr: string;
  metaTitleEn?: string | null;
  metaTitleAr?: string | null;
  metaDescriptionEn?: string | null;
  metaDescriptionAr?: string | null;
  updatedAt?: string | null;
}

const host = (u?: string | null) => (u || '').replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '').toLowerCase();
const isPlaceholderImage = (img?: string | null) => !img || img.includes('images.unsplash.com');

function portfolioView(base: { slug: string; name: string; cat: string; url: string; img: string }, d?: PortfolioRow): PortfolioView {
  const name = d?.title || base.name;
  return {
    slug: base.slug,
    name,
    cat: d?.category || base.cat,
    url: d?.websiteUrl || base.url,
    img: d && !isPlaceholderImage(d.image) ? d.image! : base.img,
    altEn: nonEmpty(d?.imageAltEn) || `${name} website homepage designed by Webwork`,
    altAr: nonEmpty(d?.imageAltAr) || `الصفحة الرئيسية لموقع ${name} من تصميم ويب وورك`,
    descriptionEn: nonEmpty(d?.descriptionEn) || nonEmpty(d?.content),
    descriptionAr: nonEmpty(d?.descriptionAr),
    metaTitleEn: d?.metaTitleEn, metaTitleAr: d?.metaTitleAr,
    metaDescriptionEn: d?.metaDescriptionEn, metaDescriptionAr: d?.metaDescriptionAr,
    updatedAt: d?.updatedAt || d?.createdAt || null,
  };
}

export function getPortfolio(data: SiteData): PortfolioView[] {
  const published = data.portfolio.filter(p => (p.status || 'published') === 'published');
  const byHost = new Map(published.map(p => [host(p.websiteUrl), p] as const));
  const bySlug = new Map(published.map(p => [p.slug, p] as const));
  const used = new Set<PortfolioRow>();
  const merged = portfolioData.map(s => {
    const d = bySlug.get(s.slug) || byHost.get(host(s.url));
    if (d) used.add(d);
    return portfolioView(s, d);
  });
  // Items that exist only in the CMS are shown first.
  const dbOnly = published
    .filter(p => !used.has(p))
    .map(p => portfolioView({ slug: p.slug || slugify(p.title), name: p.title, cat: p.category || '', url: p.websiteUrl || '', img: p.image || '' }, p));
  return [...dbOnly, ...merged];
}

export function getPortfolioItem(data: SiteData, slug: string) {
  return getPortfolio(data).find(p => p.slug === slug) || null;
}

// ---------- blog ----------
export interface PostView extends BlogPostItem {
  lang: 'ar' | 'en';
  publishedIso: string;
  modifiedIso: string;
  coverAlt: string;
  metaTitle?: string;
  metaDescription?: string;
  /** False only in the browser for a generated article whose body has not been loaded yet. */
  hasBody?: boolean;
  /** Slug in src/data/authors.ts. */
  authorSlug: string;
}

const AR_MONTHS: Record<string, number> = {
  'يناير': 1, 'فبراير': 2, 'مارس': 3, 'أبريل': 4, 'ابريل': 4, 'مايو': 5, 'يونيو': 6,
  'يوليو': 7, 'أغسطس': 8, 'اغسطس': 8, 'سبتمبر': 9, 'أكتوبر': 10, 'اكتوبر': 10, 'نوفمبر': 11, 'ديسمبر': 12,
};

export function toIsoDate(v?: string | null): string {
  if (!v) return '';
  const m = v.match(/(\d{1,2})\s+(\S+)\s+(\d{4})/);
  if (m && AR_MONTHS[m[2]]) return `${m[3]}-${String(AR_MONTHS[m[2]]).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
  const d = new Date(v);
  return isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10);
}

function formatArDate(iso: string) {
  if (!iso) return '';
  const d = new Date(iso);
  const name = Object.keys(AR_MONTHS).find(k => AR_MONTHS[k] === d.getUTCMonth() + 1 && !k.startsWith('ا'));
  return `${d.getUTCDate()} ${name} ${d.getUTCFullYear()}`;
}

function dbPostView(p: PostRow): PostView {
  const iso = toIsoDate(p.publishedAt || p.createdAt);
  const lang = p.language === 'en' ? 'en' : 'ar';
  const content = p.content || '';
  const words = plainText(content).split(' ').length;
  return {
    id: `db-${p.id}`,
    slug: p.slug,
    title: p.title,
    h1: p.title,
    excerpt: p.excerpt || truncate(content, 200),
    content,
    category: { ar: p.category || 'مقالات', en: p.category || 'Articles' },
    author: { name: lang === 'ar' ? 'فريق ويب وورك' : 'Webwork Team', role: '', avatar: '' },
    publishedAt: lang === 'ar' ? formatArDate(iso) : iso,
    readTime: lang === 'ar' ? `${Math.max(1, Math.round(words / 200))} دقائق قراءة` : `${Math.max(1, Math.round(words / 200))} min read`,
    coverImage: p.coverImage || '',
    coverAlt: p.coverAlt || p.title,
    focusKeyword: '',
    secondaryKeywords: [],
    longTailKeywords: [],
    seoTitle: p.metaTitle || p.seoTitle || '',
    seoDescription: p.metaDescription || p.seoDescription || '',
    canonicalUrl: '',
    faqs: [],
    images: [],
    lang,
    publishedIso: iso,
    modifiedIso: toIsoDate(p.updatedAt) || iso,
    authorSlug: DEFAULT_AUTHOR,
  };
}

export function getPosts(data: SiteData): PostView[] {
  const fromDb = data.posts.filter(p => p.status === 'published').map(dbPostView);
  const dbSlugs = new Set(fromDb.map(p => p.slug));
  const fromStatic: PostView[] = blogPosts
    .filter(p => !dbSlugs.has(p.slug))
    .map(p => {
      const iso = toIsoDate(p.publishedAt);
      return { ...p, lang: 'ar', publishedIso: iso, modifiedIso: iso, coverAlt: stockPhotoAlt(p.coverImage, 'ar') || p.h1, authorSlug: DEFAULT_AUTHOR };
    });
  // Articles generated from content/articles (scripts/build-articles.mjs); __WA__ is the configured WhatsApp link.
  const wa = whatsappLink();
  const fromArticles: PostView[] = articlePosts
    .filter(p => !dbSlugs.has(p.slug))
    .map(p => {
      const iso = toIsoDate(p.publishedAt);
      const lang = p.lang;
      // Body is filled from the registry; empty in the browser until loaded (hasBody = false).
      const body = getArticleBody(p.id);
      return { ...p, content: (body?.content || '').split('__WA__').join(wa), faqs: (body?.faqs || []).filter(f => nonEmpty(f.question) && nonEmpty(f.answer)), secondaryKeywords: body?.secondaryKeywords || [], hasBody: !!body, lang, publishedIso: iso, modifiedIso: toIsoDate(p.updatedAt) || iso, coverAlt: p.coverAlt || stockPhotoAlt(p.coverImage, lang) || p.h1, authorSlug: (p as { authorSlug?: string }).authorSlug || DEFAULT_AUTHOR };
    });
  // Author name and role on every post come from src/data/authors.ts.
  return [...fromDb, ...fromArticles, ...fromStatic].map(p => {
    const a = getAuthor(p.authorSlug);
    return { ...p, author: { name: p.lang === 'ar' ? a.nameAr : a.nameEn, role: p.lang === 'ar' ? a.roleAr : a.roleEn, avatar: a.photo } };
  });
}

// ---------- authors ----------
export function getAuthor(slug?: string | null): Author {
  return authors.find(a => a.slug === slug) || authors.find(a => a.slug === DEFAULT_AUTHOR)!;
}
export function findAuthor(slug: string): Author | null {
  return authors.find(a => a.slug === slug) || null;
}
export function postsByAuthor(data: SiteData, slug: string, lang: 'en' | 'ar'): PostView[] {
  return getPosts(data).filter(p => p.lang === lang && p.authorSlug === slug);
}

// ---------- blog categories ----------
export function categoryOfPost(post: Pick<PostView, 'category'>): BlogCategory | null {
  return blogCategories.find(c => c.labelsEn.includes(post.category.en) || c.labelsAr.includes(post.category.ar)) || null;
}
export function postsInCategory(data: SiteData, slug: string, lang: 'en' | 'ar'): PostView[] {
  return getPosts(data).filter(p => p.lang === lang && categoryOfPost(p)?.slug === slug);
}
/** Categories that have at least one post in this language, in the order of blogCategories. */
export function blogCategoriesFor(data: SiteData, lang: 'en' | 'ar'): { cat: BlogCategory; count: number }[] {
  const posts = getPosts(data).filter(p => p.lang === lang);
  return blogCategories
    .map(cat => ({ cat, count: posts.filter(p => categoryOfPost(p)?.slug === cat.slug).length }))
    .filter(c => c.count > 0);
}

/** "17 December 2026" / "17 ديسمبر 2026" from an ISO date. */
export function formatPostDate(iso: string, lang: 'en' | 'ar'): string {
  if (!iso) return '';
  if (lang === 'ar') return formatArDate(iso);
  const d = new Date(iso);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

export function getPost(data: SiteData, slug: string) {
  return getPosts(data).find(p => p.slug === slug) || null;
}

/** The same article in the other language (shared translationKey), or null. */
export function postTranslation(data: SiteData, post: PostView): PostView | null {
  const key = (post as { translationKey?: string }).translationKey;
  if (!key) return null;
  return getPosts(data).find(p => p.lang !== post.lang && (p as { translationKey?: string }).translationKey === key) || null;
}

// ---------- CMS pages (home, services, portfolio, blog, contact) ----------
export function getCmsPage(data: SiteData, slug: string) {
  return data.pages.find(p => p.slug === slug && (p.status || 'published') === 'published') || null;
}
