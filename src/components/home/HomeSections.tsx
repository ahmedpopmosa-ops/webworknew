// Home page sections laid out after the Brainvire pattern (numbered practices, trust strip,
// platforms, big-number case studies, scroll-highlighted process, two-column FAQ, final CTA),
// kept in Webwork's dark theme. Every figure shown comes from data already on the site.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../lib/LanguageContext.tsx';
import { whatsappLink } from '../../lib/siteConfig.ts';
import { seoResults } from '../../data/seoResults.ts';
import TiltCard from '../ui/TiltCard.tsx';
import { WordReveal } from '../ui/GsapEffects.tsx';
import vr360Img from '../../assets/showcase/vr360-safa.webp';
import pagespeedImg from '../../assets/showcase/pagespeed-webwork.webp';

/** Responsive sizes for Unsplash photos (the CDN resizes by the w= parameter). */
const unsplashSrcSet = (url: string) =>
  url.includes('images.unsplash.com') ? [480, 800, 1200].map(w => `${url.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(', ') : undefined;

export interface HomeService { slug: string; title: string; desc: string; img: string }

/** "/ LABEL" eyebrow above section titles. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs md:text-sm font-bold tracking-[0.2em] uppercase text-slate-400 mb-4">
      <span className="text-blue-500">/</span>{children}
    </p>
  );
}

/** Small service cards under the hero CTAs. */
export function HeroServiceCards({ services }: { services: HomeService[] }) {
  const { lp } = useLanguage();
  return (
    <div className="mt-14 w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 text-start">
      {services.map(s => (
        <Link key={s.slug} to={lp(`/services/${s.slug}`)} className="group rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md p-4 hover:border-blue-500/60 hover:bg-white/[0.07] transition-colors">
          <div className="font-black text-sm text-white leading-snug flex items-start justify-between gap-2">
            <span>{s.title}</span>
            <ArrowUpRight className="w-4 h-4 shrink-0 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <p className="text-xs text-slate-400 mt-2 line-clamp-2">{s.desc}</p>
        </Link>
      ))}
    </div>
  );
}

/** Numbered practices: each practice lists its services; the panel shows the one in focus. */
export function Capabilities({ groups }: { groups: { title: string; lead: string; items: HomeService[] }[] }) {
  const { language, lp } = useLanguage();
  const isAr = language === 'ar';
  const [g, setG] = useState(0);
  const [i, setI] = useState(0);
  const group = groups[g];
  const item = group.items[Math.min(i, group.items.length - 1)];

  return (
    <section className="py-24 md:py-32 w-full bg-gradient-to-br from-[#05070d] via-[#071230] to-[#0a2a7a]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <Eyebrow>{isAr ? 'خدماتنا' : 'Capabilities'}</Eyebrow>
        <WordReveal as="h2" text={isAr ? 'نصمم. نبني. نظهر. ننمو.' : 'Design. Build. Rank. Grow.'} className="block text-4xl md:text-6xl font-black tracking-tighter mb-6" />
        <p className="text-slate-400 max-w-2xl mb-12">
          {isAr ? 'ثلاث ممارسات في فريق واحد: كل مشروع يبدأ بخطة واضحة وينتهي بنتيجة تقدر تقيسها.' : 'Three practices, one team: every project starts with a clear plan and ends with a result you can measure.'}
        </p>

        <div className="flex flex-wrap gap-2 mb-10" role="tablist">
          {groups.map((gr, idx) => (
            <button key={idx} type="button" role="tab" aria-selected={g === idx} onClick={() => { setG(idx); setI(0); }}
              className={`px-5 py-2.5 rounded-full text-sm font-bold border transition-colors ${g === idx ? 'bg-blue-600 border-blue-600 text-white' : 'border-white/15 text-slate-300 hover:border-white/40'}`}>
              <span className="font-mono me-2" dir="ltr">/0{idx + 1}</span>{gr.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-blue-400 mb-2" dir="ltr">/0{g + 1}</p>
            <h3 className="text-3xl md:text-4xl font-black mb-3">{group.title}</h3>
            <p className="text-slate-300 mb-6">{group.lead}</p>
            <ul className="border-t border-white/10">
              {group.items.map((s, idx) => (
                <li key={s.slug}>
                  <button type="button" onMouseEnter={() => setI(idx)} onFocus={() => setI(idx)} onClick={() => setI(idx)}
                    className={`w-full flex items-center gap-4 py-4 border-b border-white/10 text-start transition-colors ${idx === i ? 'text-white' : 'text-slate-400 hover:text-slate-300'}`}>
                    <span className="font-mono text-xs" dir="ltr">0{idx + 1}</span>
                    <span className="text-lg font-bold flex-1">{s.title}</span>
                    {idx === i && <span className="w-2 h-2 rounded-full bg-blue-500" />}
                  </button>
                </li>
              ))}
            </ul>
            <Link to={lp(`/services/${item.slug}`)} className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full border border-white/20 font-bold text-sm hover:bg-white hover:text-slate-950 transition-colors">
              {isAr ? `تفاصيل ${item.title}` : `Explore ${item.title}`} <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="lg:col-span-7">
            <TiltCard className="rounded-3xl" max={5}>
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-slate-900 aspect-[16/11]">
                <img key={item.slug} src={item.img} srcSet={unsplashSrcSet(item.img)} sizes="(min-width: 1024px) 700px, 100vw" alt={item.title} width={1200} height={825} loading="lazy" decoding="async" className="w-full h-full object-cover animate-[fadeIn_.5s_ease]" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent" />
                <div className="absolute bottom-0 inset-x-0 p-6 md:p-8">
                  <h4 className="text-2xl font-black mb-2">{item.title}</h4>
                  <p className="text-slate-300 max-w-lg">{item.desc}</p>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Platforms and tools we build on (text wordmarks, no third-party logos). */
export function Platforms() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const names = ['WordPress', 'WooCommerce', 'Shopify', 'React', 'Flutter', 'Google Ads', 'Meta Ads', 'Google Search Console', 'Google Analytics 4', 'TikTok Ads'];
  return (
    <section className="py-16 w-full bg-slate-950 border-y border-white/5">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <Eyebrow>{isAr ? 'المنصات اللي بنشتغل عليها' : 'Platforms we build on'}</Eyebrow>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border-t border-s border-white/10" dir="ltr">
          {names.map(n => (
            <li key={n} className="border-b border-e border-white/10 px-4 py-6 text-center text-lg font-black text-slate-300 hover:text-white hover:bg-white/[0.03] transition-colors">{n}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Big-number case studies from real Search Console data and the 360 tour. */
export function CaseStudies() {
  const { language, lp } = useLanguage();
  const isAr = language === 'ar';
  const safa = seoResults.find(r => r.domain === 'safalighting.com');
  const clh = seoResults.find(r => r.domain === 'clh-eg.com');
  const cases = [
    safa && {
      big: safa.clicks, tag: 'safalighting.com', kind: isAr ? 'سيو · متجر إلكتروني' : 'SEO · E-commerce',
      line: isAr ? 'نقرة من بحث جوجل' : 'clicks from Google Search',
      sub: isAr ? `${safa.impressions} مرة ظهور، ومتوسط ترتيب ${safa.position} — ${safa.periodAr}.` : `${safa.impressions} impressions, average position ${safa.position} — ${safa.periodEn}.`,
      img: safa.img, w: 1089, h: 313, to: lp('/portfolio#seo-results'), cta: isAr ? 'شوف نتائج السيو' : 'See SEO results',
    },
    clh && {
      big: clh.impressions, tag: 'clh-eg.com', kind: isAr ? 'سيو · متجر إلكتروني' : 'SEO · E-commerce',
      line: isAr ? 'مرة ظهور في جوجل' : 'impressions on Google',
      sub: isAr ? `${clh.clicks} نقرة — ${clh.periodAr}.` : `${clh.clicks} clicks — ${clh.periodEn}.`,
      img: clh.img, w: 1089, h: 313, to: lp('/portfolio/clh-egypt'), cta: isAr ? 'تفاصيل المشروع' : 'Project details',
    },
    {
      big: '360°', tag: 'safalighting.com', kind: isAr ? 'جولة افتراضية' : 'Virtual tour',
      line: isAr ? 'جولة في معرض صفا للإضاءة' : 'Safa Lighting showroom tour',
      sub: isAr ? 'العميل يلف المعرض كله من موبايله قبل ما يزوره.' : 'Customers walk the whole showroom from their phone before visiting.',
      img: vr360Img, w: 900, h: 452, to: lp('/services/360-vr#live-work'), cta: isAr ? 'جرّب الجولة' : 'Try the tour',
    },
    {
      big: '95', tag: 'webwork-eg.com', kind: isAr ? 'تصميم مواقع · سرعة' : 'Web design · Speed',
      line: isAr ? 'أداء موقعنا على Google PageSpeed (موبايل)' : 'Our own site on Google PageSpeed (mobile)',
      sub: isAr ? '100 سهولة الوصول، 100 سيو، 96 أفضل الممارسات، وأول ظهور للمحتوى خلال 1.7 ثانية. اختبار ديسمبر 2026.' : '100 Accessibility, 100 SEO, 96 Best Practices, first content in 1.7 s. Tested December 2026.',
      img: pagespeedImg, w: 1058, h: 657, to: lp('/services/web-design'), cta: isAr ? 'خدمة تصميم المواقع' : 'Web design service',
    },
  ].filter(Boolean) as { big: string; tag: string; kind: string; line: string; sub: string; img: string; w: number; h: number; to: string; cta: string }[];

  return (
    <section className="py-24 md:py-32 w-full bg-slate-950">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <Eyebrow>{isAr ? 'نتائج حقيقية' : 'Case studies'}</Eyebrow>
        <WordReveal as="h2" text={isAr ? 'أرقام من شغل حقيقي.' : 'Numbers from real work.'} className="block text-4xl md:text-6xl font-black tracking-tighter mb-12" />
        <div className="space-y-6">
          {cases.map(c => (
            <Link key={c.tag + c.big} to={c.to} className="group grid grid-cols-1 lg:grid-cols-2 rounded-[2rem] overflow-hidden border border-white/10 bg-gradient-to-br from-slate-900 to-[#0b1a44] hover:border-blue-500/50 transition-colors">
              <div className="p-8 md:p-12 flex flex-col justify-between gap-8">
                <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-widest">
                  <span className="px-3 py-1.5 rounded-full bg-white/10" dir="ltr">{c.tag}</span>
                  <span className="px-3 py-1.5 rounded-full border border-white/15 text-slate-300">{c.kind}</span>
                </div>
                <div>
                  <div className="w-fit text-7xl md:text-8xl font-black tracking-tighter text-white leading-none" dir="ltr">{c.big}</div>
                  <div className="text-xl md:text-2xl font-bold mt-3">{c.line}</div>
                  <p className="text-slate-400 mt-2">{c.sub}</p>
                </div>
                <span className="inline-flex items-center gap-2 w-fit px-5 py-2.5 rounded-full bg-white text-slate-950 font-bold text-sm">{c.cta} <ArrowUpRight className="w-4 h-4" /></span>
              </div>
              <div className="bg-white/5 min-h-[260px] lg:min-h-full flex items-center justify-center p-6">
                <img src={c.img} alt={c.line} width={c.w} height={c.h} loading="lazy" decoding="async" className="w-full h-auto rounded-xl shadow-2xl group-hover:scale-[1.02] transition-transform duration-700" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Process steps; the step in the middle of the screen lights up. */
export function HowWeWork({ steps }: { steps: { title: string; desc: string }[] }) {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.idx)); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    refs.current.forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="py-24 md:py-32 w-full bg-gradient-to-br from-[#05070d] via-[#071230] to-blue-700">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="lg:sticky lg:top-32 self-start">
          <Eyebrow>{isAr ? 'طريقة الشغل' : 'How we work'}</Eyebrow>
          <WordReveal as="h2" text={isAr ? 'خطة واحدة من أول يوم لحد النتيجة.' : 'One plan from day one to the result.'} className="block text-4xl md:text-6xl font-black tracking-tighter" />
        </div>
        <ol className="border-t border-white/10">
          {steps.map((s, idx) => (
            <li key={idx} data-idx={idx} ref={el => { refs.current[idx] = el; }} className={`flex gap-5 py-10 border-b border-white/10 transition-opacity duration-500 ${active === idx ? 'opacity-100' : 'opacity-40'}`}>
              <span className={`w-10 h-10 shrink-0 rounded-full border flex items-center justify-center font-mono text-sm transition-colors ${active === idx ? 'bg-white text-slate-950 border-white' : 'border-white/30'}`} dir="ltr">{idx + 1}</span>
              <div>
                <h3 className="text-2xl md:text-3xl font-black mb-2">{s.title}</h3>
                <p className="text-slate-300 text-lg">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Two-column FAQ. */
export function HomeFaq() {
  const { language } = useLanguage();
  const isAr = language === 'ar';
  const faqs = isAr ? [
    { q: 'ويب وورك بتعمل إيه؟', a: 'ويب وورك شركة تسويق رقمي في القاهرة متخصصة في تصميم المواقع والمتاجر الإلكترونية والسيو وإدارة الإعلانات وبرمجة التطبيقات.' },
    { q: 'هل بتشتغلوا على المواقع الموجودة ولا لازم موقع جديد؟', a: 'الاتنين. ممكن نحسّن موقعك الحالي (السرعة، السيو، صفحات الخدمات) أو نبني موقع جديد لو ده الأنسب لهدفك.' },
    { q: 'إزاي أعرف نتيجة السيو؟', a: 'من Google Search Console: النقرات ومرات الظهور ومتوسط الترتيب. شوف أمثلة حقيقية في قسم نتائج السيو في صفحة أعمالنا.' },
    { q: 'أبدأ إزاي؟', a: 'ابعتلنا على واتساب أو املأ النموذج تحت. بنفهم نشاطك وهدفك الأول، وبعدها نبعتلك خطة وعرض سعر واضح.' },
  ] : [
    { q: 'What does Webwork do?', a: 'Webwork is a Cairo-based digital agency specializing in web design, e-commerce, SEO, paid ads and mobile app development.' },
    { q: 'Do you work on existing sites or only new ones?', a: 'Both. We can improve your current site (speed, SEO, service pages) or build a new one when that fits your goal better.' },
    { q: 'How do I see SEO results?', a: 'In Google Search Console: clicks, impressions and average position. See real examples in the SEO results on our portfolio page.' },
    { q: 'How do I start?', a: 'Message us on WhatsApp or fill in the form below. We learn about your business and goal first, then send a clear plan and quote.' },
  ];
  return (
    <section className="py-24 w-full bg-slate-950">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <Eyebrow>{isAr ? 'أسئلة شائعة' : 'FAQ'}</Eyebrow>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
          {faqs.map(f => (
            <div key={f.q} className="py-6 border-b border-white/10">
              <h3 className="text-lg font-bold text-white mb-2">{f.q}</h3>
              <p className="text-slate-400 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Final call to action band. */
export function FinalCta() {
  const { language, lp } = useLanguage();
  const isAr = language === 'ar';
  return (
    <section className="py-24 md:py-32 w-full bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <Eyebrow><span className="text-blue-100">{isAr ? 'الخطوة الجاية' : 'Next step'}</span></Eyebrow>
        <WordReveal as="h2" text={isAr ? 'يلا نقرر موقعك هيعمل إيه بعد كده.' : "Let's decide what your site does next."} className="block text-4xl md:text-7xl font-black tracking-tighter max-w-4xl mb-6" />
        <p className="text-blue-100 text-lg max-w-2xl mb-10">
          {isAr ? 'مكالمة مع فريق ويب وورك: موقعك وأهدافك وخطة واضحة، من غير كلام كتير.' : 'A call with the Webwork team: your site, your goals and a clear plan, without the sales pitch.'}
        </p>
        <div className="flex flex-wrap gap-4">
          <a href={whatsappLink(isAr ? 'مرحبًا، عايز أتكلم مع ويب وورك عن موقعي' : 'Hello, I want to talk to Webwork about my website')} target="_blank" rel="noopener" className="bg-white text-slate-950 px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-colors">
            {isAr ? 'كلمنا على واتساب' : 'Talk on WhatsApp'}
          </a>
          <Link to={lp('/contact')} className="border border-white/40 px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-colors">
            {isAr ? 'صفحة التواصل' : 'Contact page'}
          </Link>
        </div>
      </div>
    </section>
  );
}
