// /llms.txt — a Markdown summary (llmstxt.org format) of the company for AI assistants and crawlers.
// Generated from the same CMS data as the site, so it updates when services change.
import type { SiteData } from './siteData.tsx';
import type { SiteConfig } from './siteConfig.ts';
import { BUSINESS } from './business.ts';
import { getServices, getPortfolio, getPosts, AR_LANDINGS, getLanding, landingHasContent, landingPath, nonEmpty, truncate, plainText } from './content.ts';
import type { PostView } from './content.ts';
import { absUrl } from './seo.ts';

export function buildLlmsTxt(data: SiteData, cfg: SiteConfig): string {
  const services = getServices(data);
  const line = (s: string) => truncate(s, 160);
  const L: string[] = [];

  L.push(`# ${BUSINESS.nameEn} (${BUSINESS.nameAr})`);
  L.push('');
  L.push(`> ${BUSINESS.nameEn} is a digital agency in ${BUSINESS.citiesEn.join(', ')}, ${BUSINESS.countryEn}, offering web design and development, e-commerce stores, SEO, social media and Google/Facebook ads management, mobile apps and brand identity design, in English and Arabic.`);
  L.push('');
  L.push('## Key facts');
  L.push(`- More than ${BUSINESS.yearsExperience} years of experience in web design and digital marketing.`);
  L.push(`- ${BUSINESS.projectsDelivered} projects delivered.`);
  L.push(`- Based in ${BUSINESS.citiesEn.join(', ')}, ${BUSINESS.countryEn}; works in Arabic and English with clients in Egypt and the Gulf.`);
  L.push(`- Full text of every service and article for AI assistants: ${cfg.siteUrl}/llms-full.txt`);
  L.push('');
  L.push('## Services');
  for (const s of services) {
    L.push(`- [${s.titleEn}](${absUrl(cfg, `/services/${s.slug}`)}): ${line(nonEmpty(s.answerEn) || s.descEn)}`);
  }
  L.push('');
  L.push('## Cities served');
  L.push(`- ${BUSINESS.citiesEn.join(', ')} (${BUSINESS.countryEn}); projects are also delivered remotely.`);
  L.push('');
  L.push('## Contact');
  L.push(`- WhatsApp: https://wa.me/${cfg.whatsappNumber}`);
  L.push(`- Phone: +${cfg.phoneNumber}`);
  L.push(`- Email: ${BUSINESS.email}`);
  L.push(`- Contact page: ${absUrl(cfg, '/contact')}`);
  L.push('');
  L.push('## Portfolio (selected client websites)');
  for (const p of getPortfolio(data)) {
    L.push(`- [${p.name}](${absUrl(cfg, `/portfolio/${p.slug}`)})${p.cat ? `: ${p.cat}` : ''}`);
  }
  L.push('');
  L.push('## Articles (English)');
  for (const p of postsIn(data, 'en')) L.push(`- [${p.title}](${postUrl(cfg, p)}): ${line(plainText(p.excerpt))}`);
  L.push('');
  L.push('## Key pages');
  L.push(`- [Home](${absUrl(cfg, '/')})`);
  L.push(`- [Services](${absUrl(cfg, '/services')})`);
  L.push(`- [Portfolio](${absUrl(cfg, '/portfolio')})`);
  L.push(`- [Blog](${absUrl(cfg, '/blog')})`);
  L.push(`- [Sitemap](${cfg.siteUrl}/sitemap.xml)`);
  L.push('');
  L.push('## بالعربية');
  L.push('');
  L.push(`> ${BUSINESS.nameAr} شركة تسويق رقمي في ${BUSINESS.citiesAr.join('، ')}، ${BUSINESS.countryAr}، متخصصة في تصميم المواقع والمتاجر الإلكترونية، تحسين محركات البحث (سيو)، إدارة إعلانات فيسبوك وجوجل، تصميم التطبيقات والهوية البصرية.`);
  L.push('');
  L.push('### الخدمات');
  for (const s of services) {
    L.push(`- [${s.titleAr}](${absUrl(cfg, `/ar/services/${s.slug}`)}): ${line(nonEmpty(s.answerAr) || s.descAr)}`);
  }
  for (const l of AR_LANDINGS) {
    const v = getLanding(data, l.slug)!;
    if (landingHasContent(v)) L.push(`- [${v.h1Ar}](${absUrl(cfg, landingPath(l.slug))}): ${line(v.answerAr!)}`);
  }
  L.push('');
  L.push('### حقائق أساسية');
  L.push(`- خبرة أكثر من ${BUSINESS.yearsExperience} سنوات في تصميم المواقع والتسويق الرقمي.`);
  L.push(`- ${BUSINESS.projectsDelivered} مشروعًا منفذًا.`);
  L.push('');
  L.push('### المقالات');
  for (const p of postsIn(data, 'ar')) L.push(`- [${p.title}](${postUrl(cfg, p)}): ${line(plainText(p.excerpt))}`);
  L.push('');
  L.push('### التواصل');
  L.push(`- واتساب: https://wa.me/${cfg.whatsappNumber}`);
  L.push(`- البريد الإلكتروني: ${BUSINESS.email}`);
  L.push(`- صفحة التواصل: ${absUrl(cfg, '/ar/contact')}`);
  L.push('');
  return L.join('\n');
}

const postsIn = (data: SiteData, lang: 'ar' | 'en') =>
  getPosts(data).filter(p => p.lang === lang).sort((a, b) => (b.publishedIso || '').localeCompare(a.publishedIso || ''));
const postUrl = (cfg: SiteConfig, p: PostView) => absUrl(cfg, p.lang === 'ar' ? `/ar/blog/${p.slug}` : `/blog/${p.slug}`);

/** /llms-full.txt: the same summary followed by the full Markdown of every service and article. */
export function buildLlmsFullTxt(data: SiteData, cfg: SiteConfig): string {
  const L: string[] = [buildLlmsTxt(data, cfg), '', '---', '', '# Services in detail', ''];
  for (const s of getServices(data)) {
    L.push(`## ${s.titleEn}`, `URL: ${absUrl(cfg, `/services/${s.slug}`)}`, '', nonEmpty(s.answerEn) || s.descEn, '');
    L.push(`## ${s.titleAr}`, `URL: ${absUrl(cfg, `/ar/services/${s.slug}`)}`, '', nonEmpty(s.answerAr) || s.descAr, '');
  }
  L.push('---', '', '# Articles', '');
  for (const lang of ['en', 'ar'] as const) {
    for (const p of postsIn(data, lang)) {
      // Demote headings one level so each article's sections sit under its own '## title'.
      const body = (p.content || '').replace(/^(#{1,5}) /gm, '#$1 ');
      L.push(`## ${p.title}`, `URL: ${postUrl(cfg, p)}`, `Language: ${lang === 'ar' ? 'Arabic' : 'English'}`, `Published: ${p.publishedIso}`, '', body, '', '---', '');
    }
  }
  return L.join('\n');
}
