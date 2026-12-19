// Single source of truth for per-URL SEO: status code, title, description, canonical,
// hreflang alternates, robots, Open Graph image and JSON-LD.
// Used by the server (head tags, sitemap.xml, llms.txt) and by the browser (title updates on navigation).
import type { SiteData } from './siteData.tsx';
import type { SiteConfig } from './siteConfig.ts';
import { BUSINESS, isSet } from './business.ts';
import { seoConfig } from './seoConfig.ts';
import {
  getServices, getService, getLanding, landingHasContent, landingPath, AR_LANDINGS,
  getPortfolio, getPortfolioItem, getPosts, getPost, getCmsPage, postTranslation,
  getAuthor, findAuthor, postsByAuthor, postsInCategory, blogCategoriesFor, PostView, truncate, nonEmpty, ServiceView,
} from './content.ts';
import { blogCategories, blogCategoryPath } from '../data/blogCategories.ts';
import { authors, authorPath, Author } from '../data/authors.ts';

export type Lang = 'en' | 'ar';
export type RouteKind =
  | 'home' | 'services' | 'service' | 'landing' | 'portfolio' | 'portfolioItem'
  | 'blog' | 'post' | 'blogCategory' | 'author' | 'contact' | 'notFound';

export interface RouteMeta {
  kind: RouteKind;
  status: 200 | 404;
  lang: Lang;
  path: string; // decoded
  slug?: string;
  title: string;
  description: string;
  canonical: string | null;
  alternates: { en?: string; ar?: string; xDefault?: string };
  robots: string;
  ogType: 'website' | 'article';
  ogImage: string;
  jsonLd: object[];
  whatsappMessage: string;
  preloadImage?: string;
  lastmod?: string;
}

/** Date the static (file-based) content was last edited; used for <lastmod>. */
export const STATIC_CONTENT_DATE = '2026-12-06';

const BRAND: Record<Lang, string> = { en: 'Webwork', ar: 'ويب وورك' };
const withBrand = (t: string, lang: Lang) => `${t} | ${BRAND[lang]}`;

export const HOME_H1: Record<Lang, string> = {
  en: 'Web Design, SEO & Digital Marketing Agency in Cairo',
  ar: 'شركة تصميم مواقع وتسويق رقمي في القاهرة',
};

const STATIC: Record<'home' | 'services' | 'portfolio' | 'blog' | 'contact', Record<Lang, { title: string; description: string }>> = {
  home: {
    en: {
      title: 'Web Design, SEO & Digital Marketing Agency in Cairo | Webwork',
      description: 'Webwork is a web design, e-commerce, SEO and ads management agency in Cairo. Request a quote on WhatsApp – reply within 24 hours.',
    },
    ar: {
      title: 'شركة تصميم مواقع وسيو وتسويق رقمي في القاهرة | ويب وورك',
      description: 'ويب وورك شركة تصميم مواقع ومتاجر إلكترونية وسيو وإدارة إعلانات في القاهرة. اطلب عرض سعر على واتساب – بنرد خلال 24 ساعة.',
    },
  },
  services: {
    en: { title: 'Web Design, SEO & Digital Marketing Services | Webwork', description: seoConfig['/services'].description },
    ar: { title: 'خدمات تصميم المواقع والسيو والتسويق الرقمي | ويب وورك', description: seoConfig['/ar/services'].description },
  },
  portfolio: {
    en: { title: 'Portfolio: Websites & E-commerce Stores We Built | Webwork', description: 'Browse websites, online stores and SEO projects built by Webwork for companies in Egypt, Saudi Arabia and beyond.' },
    ar: { title: seoConfig['/ar/portfolio'].title, description: seoConfig['/ar/portfolio'].description },
  },
  blog: {
    en: { title: 'Digital Marketing, SEO & Web Design Blog | Webwork', description: seoConfig['/blog'].description },
    ar: { title: seoConfig['/ar/blog'].title, description: seoConfig['/ar/blog'].description },
  },
  contact: {
    en: { title: 'Contact Webwork | Get a Web Design or SEO Quote', description: seoConfig['/contact'].description },
    ar: { title: seoConfig['/ar/contact'].title, description: seoConfig['/ar/contact'].description },
  },
};

const DEFAULT_WA: Record<Lang, string> = {
  en: 'Hello, I would like a quote from Webwork',
  ar: 'مرحبًا، عايز عرض سعر من ويب وورك',
};

// ---------- url helpers ----------
export function safeDecode(p: string) {
  try { return decodeURIComponent(p); } catch { return p; }
}
export const absUrl = (cfg: SiteConfig, path: string) => cfg.siteUrl + encodeURI(path);
const absImage = (cfg: SiteConfig, img?: string | null) =>
  !img ? '' : /^https?:\/\//.test(img) ? img : cfg.siteUrl + (img.startsWith('/') ? img : '/' + img);

export const enPath = (rest: string) => rest || '/';
export const arPath = (rest: string) => (rest === '/' || rest === '' ? '/ar/' : `/ar${rest}`);

/** Splits a decoded pathname into language and the language-neutral remainder ("/services/x"). */
export function splitLang(path: string): { lang: Lang; rest: string } {
  if (path === '/ar' || path === '/ar/') return { lang: 'ar', rest: '/' };
  if (path.startsWith('/ar/')) return { lang: 'ar', rest: path.slice(3) };
  return { lang: 'en', rest: path || '/' };
}

/** Path of the same page in the other language, or null when it has no counterpart. */
export function switchLanguagePath(path: string, data: SiteData, cfg: SiteConfig): string {
  const meta = resolveRoute(path, data, cfg);
  const target = meta.lang === 'en' ? meta.alternates.ar : meta.alternates.en;
  if (target) return safeDecode(target.replace(cfg.siteUrl, ''));
  return meta.lang === 'en' ? '/ar/' : '/';
}

// ---------- JSON-LD ----------
// One Organization node (@id https://webwork-eg.com/#organization) is output on every page and
// referenced by @id from Service, BlogPosting and CreativeWork. Values come from BUSINESS
// (src/lib/business.ts). TODO (owner): streetAddress, postalCode, geo, openingHours and sameAs
// are empty there until real data is supplied; empty values are left out of the markup.
export const ORG_ID = (cfg: SiteConfig) => `${cfg.siteUrl}/#organization`;

export function organizationLd(cfg: SiteConfig, lang: Lang) {
  const b = BUSINESS;
  const ld: any = {
    '@context': 'https://schema.org',
    // ProfessionalService is a LocalBusiness (and so an Organization) subtype.
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID(cfg),
    name: b.nameEn,
    alternateName: b.nameAr,
    legalName: b.legalNameEn,
    url: `${cfg.siteUrl}/`,
    logo: `${cfg.siteUrl}${b.logoPath}`,
    image: `${cfg.siteUrl}/og-default.png`,
    description: STATIC.home[lang].description,
    email: b.email,
    telephone: `+${cfg.phoneNumber}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: b.address.locality,
      addressRegion: b.address.region,
      addressCountry: b.address.country,
      ...(isSet(b.address.street) ? { streetAddress: b.address.street } : {}),
      ...(isSet(b.address.postalCode) ? { postalCode: b.address.postalCode } : {}),
    },
    areaServed: [
      ...b.citiesEn.map(c => ({ '@type': 'City', name: c })),
      { '@type': 'Country', name: b.countryEn },
    ],
    availableLanguage: ['en', 'ar'],
    knowsAbout: b.knowsAbout,
  };
  if (b.geo) ld.geo = { '@type': 'GeoCoordinates', latitude: b.geo.latitude, longitude: b.geo.longitude };
  if (b.openingHours.length) {
    ld.openingHoursSpecification = b.openingHours.map(h => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes,
    }));
  }
  if (isSet(b.priceRange)) ld.priceRange = b.priceRange;
  const sameAs = b.sameAs.filter(isSet);
  if (sameAs.length) ld.sameAs = sameAs;
  return ld;
}

function breadcrumbLd(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  };
}

/** BlogPosting.author / ProfilePage.mainEntity node for an author. */
function authorLd(cfg: SiteConfig, a: Author, lang: Lang) {
  const url = absUrl(cfg, authorPath(a.slug, lang));
  const node: any = {
    '@type': a.type,
    '@id': `${absUrl(cfg, authorPath(a.slug, 'en'))}#author`,
    name: lang === 'ar' ? a.nameAr : a.nameEn,
    url,
    description: lang === 'ar' ? a.bioAr : a.bioEn,
  };
  if (a.type === 'Person') {
    node.jobTitle = lang === 'ar' ? a.roleAr : a.roleEn;
    node.worksFor = { '@id': ORG_ID(cfg) };
    if (isSet(a.photo)) node.image = absImage(cfg, a.photo);
  } else {
    node.parentOrganization = { '@id': ORG_ID(cfg) };
  }
  if (isSet(a.linkedin)) node.sameAs = [a.linkedin];
  return node;
}

/** ItemList of posts for category and author pages. */
function postListLd(cfg: SiteConfig, posts: PostView[]) {
  return {
    '@type': 'ItemList',
    itemListElement: posts.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: absUrl(cfg, p.lang === 'ar' ? `/ar/blog/${p.slug}` : `/blog/${p.slug}`), name: p.h1 || p.title })),
  };
}

function faqLd(faqs: { q: string; a: string }[]) {
  const list = faqs.filter(f => nonEmpty(f.q) && nonEmpty(f.a));
  if (!list.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: list.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

const HOME_NAME: Record<Lang, string> = { en: 'Home', ar: 'الرئيسية' };
const SECTION_NAME: Record<string, Record<Lang, string>> = {
  services: { en: 'Services', ar: 'الخدمات' },
  portfolio: { en: 'Portfolio', ar: 'أعمالنا' },
  blog: { en: 'Blog', ar: 'المدونة' },
  contact: { en: 'Contact', ar: 'تواصل معنا' },
};

// ---------- resolver ----------
function base(kind: RouteKind, lang: Lang, path: string, cfg: SiteConfig): RouteMeta {
  return {
    kind, status: 200, lang, path,
    title: '', description: '', canonical: null, alternates: {},
    robots: 'index, follow, max-image-preview:large',
    ogType: 'website', ogImage: `${cfg.siteUrl}/og-default.png`,
    jsonLd: [organizationLd(cfg, lang)],
    whatsappMessage: DEFAULT_WA[lang],
  };
}

function pair(meta: RouteMeta, cfg: SiteConfig, rest: string) {
  const en = absUrl(cfg, enPath(rest));
  const ar = absUrl(cfg, arPath(rest));
  meta.alternates = { en, ar, xDefault: en };
  meta.canonical = meta.lang === 'en' ? en : ar;
}

function notFound(lang: Lang, path: string, cfg: SiteConfig): RouteMeta {
  const m = base('notFound', lang, path, cfg);
  m.status = 404;
  m.robots = 'noindex, follow';
  m.title = lang === 'ar' ? 'الصفحة غير موجودة | ويب وورك' : 'Page Not Found | Webwork';
  m.description = lang === 'ar' ? 'الصفحة التي تبحث عنها غير موجودة.' : 'The page you are looking for does not exist.';
  m.jsonLd = [];
  return m;
}

function servicePage(m: RouteMeta, s: ServiceView, cfg: SiteConfig, rest: string) {
  const ar = m.lang === 'ar';
  const name = ar ? s.titleAr : s.titleEn;
  const legacy = seoConfig[m.path];
  m.title = nonEmpty(ar ? s.metaTitleAr : s.metaTitleEn) || legacy?.title || withBrand(name, m.lang);
  m.description =
    nonEmpty(ar ? s.metaDescriptionAr : s.metaDescriptionEn) || legacy?.description ||
    truncate(nonEmpty(ar ? s.answerAr : s.answerEn) || (ar ? s.descAr : s.descEn) || (ar ? s.introAr : s.introEn)[0] || name);
  m.whatsappMessage = ar ? s.whatsappAr! : s.whatsappEn!;
  m.lastmod = s.updatedAt ? s.updatedAt.slice(0, 10) : STATIC_CONTENT_DATE;
  if (s.img) {
    m.ogImage = absImage(cfg, s.img);
    m.preloadImage = s.img;
  }
  const url = m.canonical!;
  const sectionUrl = absUrl(cfg, ar ? '/ar/services' : '/services');
  const crumbs = s.kind === 'landing'
    ? [{ name: HOME_NAME[m.lang], url: absUrl(cfg, ar ? '/ar/' : '/') }, { name, url }]
    : [
        { name: HOME_NAME[m.lang], url: absUrl(cfg, ar ? '/ar/' : '/') },
        { name: SECTION_NAME.services[m.lang], url: sectionUrl },
        { name, url },
      ];
  const service: any = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    serviceType: name,
    description: m.description,
    url,
    provider: { '@id': `${cfg.siteUrl}/#organization` },
    areaServed: [...BUSINESS.citiesEn.map(c => ({ '@type': 'City', name: c })), { '@type': 'Country', name: BUSINESS.countryEn }],
    inLanguage: m.lang,
  };
  if (s.img) service.image = absImage(cfg, s.img);
  m.jsonLd.push(service);
  const faq = faqLd(s.faqs.map(f => ({ q: ar ? f.qAr : f.qEn, a: ar ? f.aAr : f.aEn })));
  if (faq) m.jsonLd.push(faq);
  m.jsonLd.push(breadcrumbLd(crumbs));
}

export function resolveRoute(rawPath: string, data: SiteData, cfg: SiteConfig): RouteMeta {
  const path = safeDecode(rawPath.split('?')[0]);
  const { lang, rest } = splitLang(path);
  const ar = lang === 'ar';
  const seg = rest.split('/').filter(Boolean);

  // Static section pages
  const staticKind = seg.length === 0 ? 'home' : seg.length === 1 ? seg[0] : null;
  if (staticKind && staticKind in STATIC) {
    const kind = staticKind as keyof typeof STATIC;
    const m = base(kind, lang, path, cfg);
    pair(m, cfg, rest);
    const cms = getCmsPage(data, kind);
    m.title = nonEmpty(ar ? cms?.metaTitleAr : cms?.metaTitleEn) || STATIC[kind][lang].title;
    m.description = nonEmpty(ar ? cms?.metaDescriptionAr : cms?.metaDescriptionEn) || STATIC[kind][lang].description;
    if (cms?.socialImage) m.ogImage = absImage(cfg, cms.socialImage);
    if (cms?.robotsMeta && /noindex/i.test(cms.robotsMeta)) m.robots = cms.robotsMeta;
    m.lastmod = cms?.updatedAt ? String(cms.updatedAt).slice(0, 10) : STATIC_CONTENT_DATE;
    if (kind === 'home') {
      m.jsonLd.push({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${cfg.siteUrl}/#website`,
        name: BRAND[lang],
        url: m.canonical,
        inLanguage: lang,
        publisher: { '@id': ORG_ID(cfg) },
      });
    }
    if (kind !== 'home') {
      m.jsonLd.push(breadcrumbLd([
        { name: HOME_NAME[lang], url: absUrl(cfg, ar ? '/ar/' : '/') },
        { name: SECTION_NAME[kind][lang], url: m.canonical! },
      ]));
    }
    return m;
  }

  // /services/:slug
  if (seg.length === 2 && seg[0] === 'services') {
    const s = getService(data, seg[1]);
    if (!s) return notFound(lang, path, cfg);
    const m = base('service', lang, path, cfg);
    m.slug = s.slug;
    pair(m, cfg, rest);
    servicePage(m, s, cfg, rest);
    return m;
  }

  // /ar/<arabic landing slug>
  if (ar && seg.length === 1 && AR_LANDINGS.some(l => l.slug === seg[0])) {
    const s = getLanding(data, seg[0])!;
    const m = base('landing', lang, path, cfg);
    m.slug = s.slug;
    const self = absUrl(cfg, landingPath(s.slug));
    m.canonical = self;
    const en = nonEmpty(s.enAlternate);
    m.alternates = en ? { ar: self, en: absUrl(cfg, en), xDefault: absUrl(cfg, en) } : { ar: self };
    servicePage(m, s, cfg, rest);
    if (!landingHasContent(s)) m.robots = 'noindex, follow';
    return m;
  }

  // /portfolio/:slug
  if (seg.length === 2 && seg[0] === 'portfolio') {
    const p = getPortfolioItem(data, seg[1]);
    if (!p) return notFound(lang, path, cfg);
    const m = base('portfolioItem', lang, path, cfg);
    m.slug = p.slug;
    pair(m, cfg, rest);
    const siteHost = p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
    m.title = nonEmpty(ar ? p.metaTitleAr : p.metaTitleEn) || (ar ? `تصميم موقع ${p.name} | ويب وورك` : `${p.name} Website Design | Webwork`);
    m.description =
      nonEmpty(ar ? p.metaDescriptionAr : p.metaDescriptionEn) ||
      truncate(nonEmpty(ar ? p.descriptionAr : p.descriptionEn) ||
        (ar
          ? `موقع ${p.name} (${p.cat}) من تصميم وتطوير ويب وورك، شركة تصميم مواقع وسيو في القاهرة. شاهد الموقع: ${siteHost}`
          : `${p.name} (${p.cat}) website designed and built by Webwork, a web design and SEO agency in Cairo. Live site: ${siteHost}`));
    m.ogImage = absImage(cfg, p.img) || m.ogImage;
    m.preloadImage = p.img;
    m.whatsappMessage = ar ? `مرحبًا، شفت شغلكم في موقع ${p.name} وعايز عرض سعر لموقع مشابه` : `Hello, I saw your work on ${p.name} and would like a quote for a similar website`;
    m.lastmod = p.updatedAt ? String(p.updatedAt).slice(0, 10) : STATIC_CONTENT_DATE;
    m.jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      '@id': `${m.canonical}#work`,
      name: p.name,
      description: m.description,
      url: m.canonical,
      image: absImage(cfg, p.img),
      genre: p.cat,
      inLanguage: lang,
      creator: { '@id': ORG_ID(cfg) },
      about: { '@type': 'Organization', name: p.name, ...(p.url ? { url: p.url } : {}) },
      ...(p.url ? { mainEntity: { '@type': 'WebSite', name: p.name, url: p.url } } : {}),
    });
    m.jsonLd.push(breadcrumbLd([
      { name: HOME_NAME[lang], url: absUrl(cfg, ar ? '/ar/' : '/') },
      { name: SECTION_NAME.portfolio[lang], url: absUrl(cfg, ar ? '/ar/portfolio' : '/portfolio') },
      { name: p.name, url: m.canonical! },
    ]));
    return m;
  }

  // /blog/category/:slug and /blog/author/:slug (both languages; a page exists only with posts in that language)
  if (seg.length === 3 && seg[0] === 'blog' && (seg[1] === 'category' || seg[1] === 'author')) {
    const isCat = seg[1] === 'category';
    const cat = isCat ? blogCategories.find(c => c.slug === seg[2]) : null;
    const author = isCat ? null : findAuthor(seg[2]);
    if (!cat && !author) return notFound(lang, path, cfg);
    const posts = cat ? postsInCategory(data, cat.slug, lang) : postsByAuthor(data, author!.slug, lang);
    if (!posts.length) return notFound(lang, path, cfg);
    const m = base(isCat ? 'blogCategory' : 'author', lang, path, cfg);
    m.slug = seg[2];
    const pathOf = (l: Lang) => (cat ? blogCategoryPath(cat.slug, l) : authorPath(author!.slug, l));
    const other: Lang = ar ? 'en' : 'ar';
    const hasOther = (cat ? postsInCategory(data, cat.slug, other) : postsByAuthor(data, author!.slug, other)).length > 0;
    const self = absUrl(cfg, pathOf(lang));
    m.canonical = self;
    if (hasOther) {
      const en = absUrl(cfg, pathOf('en'));
      m.alternates = { en, ar: absUrl(cfg, pathOf('ar')), xDefault: en };
    } else {
      m.alternates = ar ? { ar: self } : { en: self, xDefault: self };
    }
    const name = cat ? (ar ? cat.nameAr : cat.nameEn) : (ar ? author!.nameAr : author!.nameEn);
    if (cat) {
      m.title = ar ? cat.titleAr : cat.titleEn;
      m.description = ar ? cat.descriptionAr : cat.descriptionEn;
    } else {
      m.title = withBrand(ar ? `${author!.nameAr}: مقالات ونبذة` : `${author!.nameEn}: Articles and Bio`, lang);
      m.description = truncate(ar ? author!.bioAr : author!.bioEn);
      if (isSet(author!.photo) && author!.photo !== BUSINESS.logoPath) m.ogImage = absImage(cfg, author!.photo);
    }
    m.lastmod = posts.map(p => p.modifiedIso || p.publishedIso).filter(Boolean).sort().pop() || STATIC_CONTENT_DATE;
    m.jsonLd.push(cat
      ? { '@context': 'https://schema.org', '@type': 'CollectionPage', '@id': `${self}#page`, name, description: m.description, url: self, inLanguage: lang, isPartOf: { '@id': `${cfg.siteUrl}/#website` }, about: { '@id': `${absUrl(cfg, ar ? cat.serviceAr.path : cat.serviceEn.path)}#service` }, mainEntity: postListLd(cfg, posts) }
      : { '@context': 'https://schema.org', '@type': 'ProfilePage', '@id': `${self}#page`, name: m.title, url: self, inLanguage: lang, mainEntity: authorLd(cfg, author!, lang), hasPart: postListLd(cfg, posts) });
    m.jsonLd.push(breadcrumbLd([
      { name: HOME_NAME[lang], url: absUrl(cfg, ar ? '/ar/' : '/') },
      { name: SECTION_NAME.blog[lang], url: absUrl(cfg, ar ? '/ar/blog' : '/blog') },
      { name, url: self },
    ]));
    return m;
  }

  // /blog/:slug
  if (seg.length === 2 && seg[0] === 'blog') {
    const post = getPost(data, seg[1]);
    if (!post) return notFound(lang, path, cfg);
    const m = base('post', lang, path, cfg);
    m.slug = post.slug;
    m.ogType = 'article';
    // Posts are written in one language; the other-language URL stays reachable but points its canonical here.
    const own = absUrl(cfg, post.lang === 'ar' ? arPath(rest) : enPath(rest));
    m.canonical = own;
    m.alternates = post.lang === 'ar' ? { ar: own } : { en: own, xDefault: own };
    // Translated articles (same translationKey, other language) get reciprocal en/ar/x-default alternates.
    // Single-language posts keep only themselves: never point them at a merely related post.
    const twin = postTranslation(data, post);
    if (twin) {
      const en = post.lang === 'en' ? own : absUrl(cfg, `/blog/${twin.slug}`);
      const arUrl = post.lang === 'ar' ? own : absUrl(cfg, `/ar/blog/${twin.slug}`);
      m.alternates = { en, ar: arUrl, xDefault: en };
    }
    m.title = nonEmpty(post.metaTitle) || nonEmpty(post.seoTitle) || withBrand(post.title, post.lang);
    m.description = nonEmpty(post.metaDescription) || nonEmpty(post.seoDescription) || truncate(post.excerpt || post.content);
    if (post.coverImage) {
      m.ogImage = absImage(cfg, post.coverImage);
      m.preloadImage = post.coverImage;
    }
    m.lastmod = post.modifiedIso || STATIC_CONTENT_DATE;
    const article: any = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${own}#article`,
      headline: post.h1 || post.title,
      description: m.description,
      inLanguage: post.lang,
      author: authorLd(cfg, getAuthor(post.authorSlug), post.lang),
      publisher: { '@id': `${cfg.siteUrl}/#organization` },
      mainEntityOfPage: { '@type': 'WebPage', '@id': own },
    };
    if (post.coverImage) article.image = [absImage(cfg, post.coverImage)];
    if (post.publishedIso) article.datePublished = post.publishedIso;
    if (post.modifiedIso || post.publishedIso) article.dateModified = post.modifiedIso || post.publishedIso;
    m.jsonLd.push(article);
    const plang = post.lang;
    m.jsonLd.push(breadcrumbLd([
      { name: HOME_NAME[plang], url: absUrl(cfg, plang === 'ar' ? '/ar/' : '/') },
      { name: SECTION_NAME.blog[plang], url: absUrl(cfg, plang === 'ar' ? '/ar/blog' : '/blog') },
      { name: post.h1 || post.title, url: own },
    ]));
    const faq = faqLd(post.faqs.map(f => ({ q: f.question, a: f.answer })));
    if (faq) m.jsonLd.push(faq);
    return m;
  }

  return notFound(lang, path, cfg);
}

// ---------- sitemap ----------
export interface SitemapEntry {
  path: string;
  lastmod: string;
  alternates: { en?: string; ar?: string; xDefault?: string };
}

/** Every indexable public URL (both languages). noindex and 404 routes are excluded. */
export function listIndexablePaths(data: SiteData): string[] {
  const rests = [
    '/', '/services', '/portfolio', '/blog', '/contact',
    ...getServices(data).map(s => `/services/${s.slug}`),
    ...getPortfolio(data).map(p => `/portfolio/${p.slug}`),
  ];
  const paths = rests.flatMap(r => [enPath(r), arPath(r)]);
  for (const p of getPosts(data)) paths.push(p.lang === 'ar' ? `/ar/blog/${p.slug}` : `/blog/${p.slug}`);
  for (const l of AR_LANDINGS) paths.push(landingPath(l.slug));
  for (const lang of ['en', 'ar'] as const) {
    for (const { cat } of blogCategoriesFor(data, lang)) paths.push(blogCategoryPath(cat.slug, lang));
    for (const a of authors) if (postsByAuthor(data, a.slug, lang).length) paths.push(authorPath(a.slug, lang));
  }
  return paths;
}

export function listSitemapEntries(data: SiteData, cfg: SiteConfig): SitemapEntry[] {
  const out: SitemapEntry[] = [];
  for (const p of listIndexablePaths(data)) {
    const m = resolveRoute(p, data, cfg);
    if (m.status !== 200 || /noindex/i.test(m.robots) || !m.canonical) continue;
    if (m.canonical !== absUrl(cfg, m.path)) continue; // only canonical URLs
    out.push({ path: m.path, lastmod: m.lastmod || STATIC_CONTENT_DATE, alternates: m.alternates });
  }
  return out;
}
