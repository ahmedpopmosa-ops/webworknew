// /llms.txt — a plain-text summary of the company for AI assistants and crawlers.
// Generated from the same CMS data as the site, so it updates when services change.
import type { SiteData } from './siteData.tsx';
import type { SiteConfig } from './siteConfig.ts';
import { BUSINESS } from './business.ts';
import { getServices, AR_LANDINGS, getLanding, landingHasContent, landingPath, nonEmpty, truncate } from './content.ts';
import { absUrl } from './seo.ts';

export function buildLlmsTxt(data: SiteData, cfg: SiteConfig): string {
  const services = getServices(data);
  const line = (s: string) => truncate(s, 160);
  const L: string[] = [];

  L.push(`# ${BUSINESS.nameEn} (${BUSINESS.nameAr})`);
  L.push('');
  L.push(`> ${BUSINESS.nameEn} is a digital agency in ${BUSINESS.citiesEn.join(', ')}, ${BUSINESS.countryEn}, offering web design and development, e-commerce stores, SEO, social media and Google/Facebook ads management, mobile apps and brand identity design, in English and Arabic.`);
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
  L.push('### التواصل');
  L.push(`- واتساب: https://wa.me/${cfg.whatsappNumber}`);
  L.push(`- البريد الإلكتروني: ${BUSINESS.email}`);
  L.push(`- صفحة التواصل: ${absUrl(cfg, '/ar/contact')}`);
  L.push('');
  return L.join('\n');
}
