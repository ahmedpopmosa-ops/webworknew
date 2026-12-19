import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Mail, MessageCircle, Tag, Timer, ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext.tsx';
import { useSiteData } from '../lib/siteData.tsx';
import { getPortfolio, getRelatedPosts, nonEmpty, ServiceView } from '../lib/content.ts';
import { whatsappLink } from '../lib/siteConfig.ts';
import pagespeedImg from '../assets/showcase/pagespeed-webwork.webp';

// Pages that show the PageSpeed result of this site as proof of build quality.
const SPEED_PROOF_PAGES = ['web-design', 'تصميم-مواقع-القاهرة'];

/**
 * Service page template (CMS-driven). Blocks:
 * answer-first intro (40–60 words), starting price, delivery time, details,
 * 3 related portfolio items, FAQ (also feeds FAQPage schema) and a WhatsApp CTA.
 * Empty blocks are not rendered, so Arabic landing pages can start as placeholders.
 */
export default function ServiceTemplate({ service }: { service: ServiceView }) {
  const { language, lp } = useLanguage();
  const data = useSiteData();
  const isAr = language === 'ar';
  const landing = service.kind === 'landing';

  const title = isAr ? service.titleAr : service.titleEn;
  const h1 = nonEmpty(isAr ? service.h1Ar : service.h1En) || title;
  const answer = nonEmpty(isAr ? service.answerAr : service.answerEn);
  const desc = isAr ? service.descAr : service.descEn;
  const price = nonEmpty(isAr ? service.priceAr : service.priceEn);
  const delivery = nonEmpty(isAr ? service.deliveryAr : service.deliveryEn);
  const intro = isAr ? service.introAr : service.introEn;
  const benefits = isAr ? service.benefitsAr : service.benefitsEn;
  const whyUs = isAr ? service.whyUsAr : service.whyUsEn;
  const imageAlt = nonEmpty(isAr ? service.imageAltAr : service.imageAltEn) || title;
  const faqs = service.faqs.filter(f => (isAr ? f.qAr && f.aAr : f.qEn && f.aEn));
  const waMessage = (isAr ? service.whatsappAr : service.whatsappEn) || '';

  const portfolio = getPortfolio(data);
  const related = (service.relatedPortfolio || [])
    .map(slug => portfolio.find(p => p.slug === slug))
    .filter(Boolean)
    .slice(0, 3) as ReturnType<typeof getPortfolio>;
  const articles = getRelatedPosts(data, service, isAr ? 'ar' : 'en');

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans pt-24 pb-20">
      {/* Breadcrumbs */}
      <nav aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'} className="max-w-4xl mx-auto px-6 mb-8 text-sm text-slate-400 flex items-center gap-2">
        <Link to={lp('/')} className="hover:text-blue-500 transition-colors">{isAr ? 'الرئيسية' : 'Home'}</Link>
        <ChevronRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
        {!landing && (
          <>
            <Link to={lp('/services')} className="hover:text-blue-500 transition-colors">{isAr ? 'الخدمات' : 'Services'}</Link>
            <ChevronRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          </>
        )}
        <span className="text-slate-200">{title}</span>
      </nav>

      <article className="max-w-4xl mx-auto px-6">
        {/* Header Section */}
        <header className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black mb-6 leading-tight">{h1}</h1>
          {(answer || desc) && (
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-light border-l-4 border-blue-600 pl-6 rtl:border-l-0 rtl:border-r-4 rtl:pl-0 rtl:pr-6">
              {answer || desc}
            </p>
          )}

          {(price || delivery) && (
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {price && (
                <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4">
                  <Tag className="w-5 h-5 text-blue-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs uppercase tracking-widest text-slate-400 font-bold">{isAr ? 'السعر' : 'Starting price'}</div>
                    <div className="text-lg font-bold">{price}</div>
                  </div>
                </div>
              )}
              {delivery && (
                <div className="flex items-center gap-3 bg-slate-900 border border-slate-800 rounded-2xl px-5 py-4">
                  <Timer className="w-5 h-5 text-blue-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs uppercase tracking-widest text-slate-400 font-bold">{isAr ? 'مدة التنفيذ' : 'Delivery time'}</div>
                    <div className="text-lg font-bold">{delivery}</div>
                  </div>
                </div>
              )}
            </div>
          )}
        </header>

        {/* Featured Image */}
        {service.img && (
          <div className="w-full h-[400px] md:h-[500px] rounded-3xl overflow-hidden mb-16 relative">
            <img
              src={service.img}
              alt={imageAlt}
              width={1200}
              height={800}
              className="w-full h-full object-cover"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
          </div>
        )}

        {/* Content Section */}
        <div className="prose prose-invert prose-lg max-w-none">
          {intro.length > 0 && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-blue-400">{landing ? `${title}: ما الذي تحصل عليه؟` : (isAr ? service.overviewHeadingAr : service.overviewHeadingEn) || (isAr ? `ما هو ${title}؟` : `What is ${title}?`)}</h2>
              <div className="space-y-4">
                {intro.map((para, idx) => (
                  <p key={idx} className="text-slate-300 leading-relaxed m-0">{para}</p>
                ))}
              </div>
            </section>
          )}

          {benefits.length > 0 && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-blue-400">{isAr ? 'فوائد ومميزات الخدمة' : 'Service Benefits'}</h2>
              <div className="space-y-4">
                {benefits.map((para, idx) => (
                  <p key={idx} className="text-slate-300 leading-relaxed m-0">{para}</p>
                ))}
              </div>
            </section>
          )}

          {service.features.length > 0 && (
            <section className="mb-16 bg-slate-900 rounded-3xl p-8 md:p-12 border border-slate-800">
              <h2 className="text-3xl font-bold mb-8">{isAr ? 'الخدمات الفرعية والتفاصيل' : 'Core Features & Details'}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <CheckCircle2 className="w-6 h-6 text-blue-500 shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <h3 className="text-xl font-bold mb-2 m-0 text-slate-100">{isAr ? feature.titleAr : feature.titleEn}</h3>
                      <p className="text-slate-400 m-0 leading-relaxed text-base">{isAr ? feature.descAr : feature.descEn}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {service.process.length > 0 && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-8 text-blue-400">{isAr ? 'كيف نعمل؟ (مراحل التنفيذ)' : 'Our Process (How We Work)'}</h2>
              <div className="space-y-6">
                {service.process.map((step, idx) => (
                  <div key={idx} className="flex flex-col md:flex-row gap-6 items-start bg-slate-900/50 p-6 rounded-2xl border border-slate-800">
                    <div className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg shrink-0 text-center min-w-[100px]">
                      {isAr ? step.stepAr : step.stepEn}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-2 m-0 text-slate-100">{isAr ? step.titleAr : step.titleEn}</h3>
                      <p className="text-slate-300 m-0 leading-relaxed">{isAr ? step.descAr : step.descEn}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {whyUs.length > 0 && (
            <section className="mb-16">
              <h2 className="text-3xl font-bold mb-6 text-blue-400">{isAr ? 'لماذا تختارنا؟' : 'Why Choose Us?'}</h2>
              <div className="space-y-4">
                {whyUs.map((para, idx) => (
                  <p key={idx} className="text-slate-300 leading-relaxed m-0">{para}</p>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Live examples of this service (embedded) */}
        {service.demos && service.demos.length > 0 && (
          <section id="live-work" className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-blue-400">{isAr ? 'سابقة أعمال: جرّب بنفسك' : 'Our work: try it yourself'}</h2>
            <div className="space-y-10">
              {service.demos.map(d => (
                <div key={d.url}>
                  <div className="rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 aspect-video">
                    <iframe
                      src={d.url}
                      title={isAr ? d.nameAr : d.nameEn}
                      loading="lazy"
                      allow="fullscreen; gyroscope; accelerometer; xr-spatial-tracking"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                    <h3 className="text-xl font-bold text-slate-100 m-0">{isAr ? d.nameAr : d.nameEn}</h3>
                    <div className="flex flex-wrap gap-4 text-sm font-bold">
                      {d.portfolioSlug && <Link to={lp(`/portfolio/${d.portfolioSlug}`)} className="text-blue-400 hover:text-blue-300">{isAr ? 'تفاصيل المشروع' : 'Project details'}</Link>}
                      <a href={d.url} target="_blank" rel="noopener" className="text-slate-300 hover:text-white inline-flex items-center gap-1">
                        {isAr ? 'افتح الجولة بملء الشاشة' : 'Open full screen'} <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Proof: this site's own Google PageSpeed result (web design pages only) */}
        {SPEED_PROOF_PAGES.includes(service.slug) && (
          <section className="mb-16" id="pagespeed">
            <h2 className="text-3xl font-bold mb-4 text-blue-400">{isAr ? 'موقعنا نفسه على Google PageSpeed' : 'Our own site on Google PageSpeed'}</h2>
            <p className="text-slate-300 mb-6 leading-relaxed">
              {isAr
                ? 'بنفس الطريقة التي نبني بها مواقع عملائنا: 95 في الأداء على الموبايل، و100 في سهولة الوصول والسيو، و96 في أفضل الممارسات، واجتياز فحص التصفح بوكلاء الذكاء الاصطناعي (اختبار webwork-eg.com في ديسمبر 2026).'
                : 'Built the same way we build client sites: 95 for mobile performance, 100 for accessibility and SEO, 96 for best practices, and a pass on the agentic browsing checks (webwork-eg.com, tested December 2026).'}
            </p>
            <figure className="m-0">
              <img src={pagespeedImg} alt={isAr ? 'نتيجة Google PageSpeed لموقع webwork-eg.com على الموبايل: الأداء 95، سهولة الوصول 100، أفضل الممارسات 96، السيو 100' : 'Google PageSpeed mobile result for webwork-eg.com: Performance 95, Accessibility 100, Best Practices 96, SEO 100'} width={1058} height={657} loading="lazy" decoding="async" className="w-full h-auto rounded-2xl border border-slate-800 bg-white" />
              <figcaption className="mt-3 text-sm text-slate-400">
                {isAr ? 'المصدر: ' : 'Source: '}
                <a href="https://pagespeed.web.dev/analysis?url=https%3A%2F%2Fwebwork-eg.com%2F" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline">
                  {isAr ? 'اختبر الموقع بنفسك على PageSpeed Insights' : 'run the test yourself on PageSpeed Insights'}
                </a>
              </figcaption>
            </figure>
          </section>
        )}

        {/* Related portfolio */}
        {related.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-blue-400">{isAr ? 'أعمال ذات صلة' : 'Related Work'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map(p => (
                <Link key={p.slug} to={lp(`/portfolio/${p.slug}`)} className="group block bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-blue-500 transition-colors">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={p.img}
                      alt={isAr ? p.altAr : p.altEn}
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-lg">{p.name}</h3>
                      <p className="text-xs uppercase tracking-widest text-slate-400 font-bold">{p.cat}</p>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-blue-400 rtl:-scale-x-100" aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Related articles: links service pages to the guides that support them (topic cluster) */}
        {articles.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-blue-400">{isAr ? 'مقالات ذات صلة' : 'Related Guides'}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {articles.map(p => (
                <li key={p.slug}>
                  <Link to={isAr ? `/ar/blog/${p.slug}` : `/blog/${p.slug}`} className="group flex h-full items-start justify-between gap-3 bg-slate-900 rounded-2xl p-5 border border-slate-800 hover:border-blue-500 transition-colors">
                    <span>
                      <span className="block font-bold text-lg leading-snug group-hover:text-blue-300">{p.title}</span>
                      <span className="mt-2 text-sm text-slate-400 line-clamp-2">{p.excerpt}</span>
                    </span>
                    <ArrowUpRight className="w-5 h-5 shrink-0 text-slate-400 group-hover:text-blue-400 rtl:-scale-x-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={lp('/blog')} className="inline-block mt-6 text-blue-400 hover:text-blue-300 font-semibold">{isAr ? 'كل المقالات' : 'All articles'}</Link>
          </section>
        )}

        {/* FAQ Section */}
        {faqs.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-blue-400">{isAr ? 'الأسئلة الشائعة (FAQ)' : 'Frequently Asked Questions (FAQ)'}</h2>
            <div className="space-y-6">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
                  <h3 className="text-xl font-bold mb-4">{isAr ? faq.qAr : faq.qEn}</h3>
                  <p className="text-slate-400 m-0 leading-relaxed">{isAr ? faq.aAr : faq.aEn}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* WhatsApp CTA */}
        <div className="mt-20 bg-gradient-to-br from-blue-900/40 to-slate-900 rounded-3xl p-8 md:p-12 border border-blue-500/20 text-center">
          <h2 className="text-3xl font-bold mb-4">{isAr ? 'هل أنت مستعد للبدء؟' : 'Ready to Get Started?'}</h2>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            {isAr
              ? 'تواصل معنا اليوم لمناقشة مشروعك والحصول على استشارة مجانية من خبراء WEBWORK.'
              : 'Contact us today to discuss your project and get a free consultation from WEBWORK experts.'}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href={whatsappLink(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-emerald-700 hover:bg-emerald-600 text-white px-8 py-4 rounded-full font-bold transition-all w-full sm:w-auto justify-center shadow-lg shadow-emerald-950/40 hover:scale-105 active:scale-95"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              {isAr ? 'اطلب عرض سعر على واتساب' : 'Get a quote on WhatsApp'}
            </a>
            <a
              href="mailto:info@webwork-eg.com"
              className="flex items-center gap-3 bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-full font-bold transition-all w-full sm:w-auto justify-center border border-slate-700"
            >
              <Mail className="w-5 h-5" aria-hidden="true" />
              {isAr ? 'راسلنا: info@webwork-eg.com' : 'Email Us'}
            </a>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-800 text-slate-400 flex flex-col md:flex-row items-center justify-center gap-4 text-sm">
            <span>WEBWORK DIGITAL AGENCY</span>
            <span className="hidden md:inline">•</span>
            <span>{isAr ? 'القاهرة، مصر' : 'Cairo, Egypt'}</span>
          </div>
        </div>
      </article>
    </div>
  );
}
