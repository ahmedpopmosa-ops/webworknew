import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import DynamicPageRenderer from '../components/DynamicPageRenderer.tsx';
import WhatsAppContactForm from '../components/WhatsAppContactForm.tsx';
import StickyShowcase from '../components/StickyShowcase.tsx';
import HeroBackground from '../components/ui/HeroBackground.tsx';
import TiltCard from '../components/ui/TiltCard.tsx';
import InfiniteCards from '../components/ui/InfiniteCards.tsx';

// Client logos (src/assets/logos/<portfolio-slug>.webp), taken from each client's own site.
const clientLogos: Record<string, string> = Object.fromEntries(
  Object.entries(import.meta.glob<string>('../assets/logos/*.webp', { eager: true, import: 'default' }))
    .map(([path, url]) => [path.split('/').pop()!.replace('.webp', ''), url]),
);
import { WordReveal, CountUp } from '../components/ui/GsapEffects.tsx';
import { Eyebrow, HeroServiceCards, Capabilities, Platforms, CaseStudies, HowWeWork, HomeFaq, FinalCta } from '../components/home/HomeSections.tsx';
import { RowData } from '../lib/builder-types.ts';

const RevealText = ({ text, className = "", animate = true }: { text: string, className?: string, animate?: boolean }) => {
  const words = text.split(" ");
  // Above-the-fold text is rendered visible immediately (fast LCP); below the fold it animates in.
  if (!animate) {
    return (
      <span className={`overflow-hidden flex flex-wrap ${className}`}>
        {words.map((word, i) => <span key={i} className="me-[1.5vw] inline-block">{word}{" "}</span>)}
      </span>
    );
  }
  return (
    <div className={`overflow-hidden flex flex-wrap ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="me-[1.5vw] inline-block"
          initial={{ y: "100%", rotate: 5, opacity: 0 }}
          whileInView={{ y: 0, rotate: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: i * 0.1, ease: [0.33, 1, 0.68, 1] }}
        >
          {word}{" "}
        </motion.span>
      ))}
    </div>
  );
};

import { useLanguage } from '../lib/LanguageContext.tsx';
import { useSiteData } from '../lib/siteData.tsx';
import { getCmsPage, getPortfolio, nonEmpty } from '../lib/content.ts';
import { HOME_H1 } from '../lib/seo.ts';


const LegacyHome = ({ t, dir, h1 }: { t: any, dir: any, h1: string }) => {
  // Marquee repeats are added after hydration so the server HTML has the text once.
  const [marqueeClones, setMarqueeClones] = useState(false);
  useEffect(() => setMarqueeClones(true), []);
  const { lp, language } = useLanguage();
  const data = useSiteData();
  const containerRef = useRef(null);
  const horizontalScrollRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const { scrollYProgress: horizontalProgress } = useScroll({
    target: horizontalScrollRef,
  });

  const x = useTransform(horizontalProgress, [0, 1], ["0%", "-80%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);


  const services = [
    { slug: 'web-design', title: t('services.1.title'), desc: t('services.1.desc'), num: '01', img: 'https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=800&auto=format&fit=crop' },
    { slug: 'digital-marketing', title: t('services.2.title'), desc: t('services.2.desc'), num: '02', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop' },
    { slug: 'seo-optimization', title: t('services.3.title'), desc: t('services.3.desc'), num: '03', img: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=800&auto=format&fit=crop' },
    { slug: 'mobile-apps', title: t('services.4.title'), desc: t('services.4.desc'), num: '04', img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop' },
    { slug: 'branding', title: t('services.5.title'), desc: t('services.5.desc'), num: '05', img: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=800&auto=format&fit=crop' },
    { slug: 'motion-graphic', title: t('services.6.title'), desc: t('services.6.desc'), num: '06', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=800&auto=format&fit=crop' },
    { slug: 'marketing-strategy', title: t('services.7.title'), desc: t('services.7.desc'), num: '07', img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=800&auto=format&fit=crop' },
    { slug: 'content-creation', title: t('services.8.title'), desc: t('services.8.desc'), num: '08', img: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?q=80&w=800&auto=format&fit=crop' },
    { slug: 'media-buying', title: t('services.9.title'), desc: t('services.9.desc'), num: '09', img: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=800&auto=format&fit=crop' },
    { slug: 'email-marketing', title: t('services.10.title'), desc: t('services.10.desc'), num: '10', img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop' },
    { slug: '360-vr', title: t('services.11.title'), desc: t('services.11.desc'), num: '11', img: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?q=80&w=800&auto=format&fit=crop' },
  ];

  const portfolio = getPortfolio(data).slice(0, 10);
  const bySlug = (slug: string) => services.find(s => s.slug === slug)!;
  const heroServices = ['web-design', 'seo-optimization', 'media-buying', 'mobile-apps', '360-vr', 'branding'].map(bySlug);
  const isAr = language === 'ar';
  const capabilityGroups = [
    { title: isAr ? 'مواقع ومتاجر وتطبيقات' : 'Websites, stores & apps', lead: isAr ? 'مواقع شركات ومتاجر وتطبيقات وجولات 360، مبنية للسرعة والبيع.' : 'Company sites, online stores, apps and 360 tours, built for speed and sales.', items: ['web-design', 'mobile-apps', '360-vr', 'branding'].map(bySlug) },
    { title: isAr ? 'السيو والمحتوى' : 'SEO & content', lead: isAr ? 'ظهور في جوجل بمحتوى بيجاوب على أسئلة عملائك، ونتايج بتتقاس من Search Console.' : 'Visibility on Google with content that answers your customers, measured in Search Console.', items: ['seo-optimization', 'content-creation', 'email-marketing', 'motion-graphic'].map(bySlug) },
    { title: isAr ? 'الإعلانات والنمو' : 'Ads & growth', lead: isAr ? 'حملات على جوجل وميتا وتيك توك بميزانية واضحة وتتبع لكل جنيه.' : 'Google, Meta and TikTok campaigns with a clear budget and tracking for every pound.', items: ['digital-marketing', 'media-buying', 'marketing-strategy'].map(bySlug) },
  ];
  const clientCards = getPortfolio(data).filter(p => p.img).map(p => ({ key: p.slug, title: p.name, subtitle: p.cat, img: p.img, logo: clientLogos[p.slug], to: lp(`/portfolio/${p.slug}`) }));
  const half = Math.ceil(clientCards.length / 2);
  const clientRowA = clientCards.slice(0, half);
  const clientRowB = clientCards.slice(half);

  return (
    <div className="flex flex-col min-h-screen font-sans bg-slate-950 text-white" ref={containerRef}>
      
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-blue-600/30 rounded-full blur-[100px] animate-pulse mix-blend-screen" />
          <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-indigo-600/20 rounded-full blur-[100px] animate-pulse mix-blend-screen" style={{ animationDelay: '2s' }} />
          <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </div>
        <HeroBackground />

        <motion.div 
          className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20"
          style={{ opacity: heroOpacity }}
        >
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-ping absolute"></span>
            <span className="w-2 h-2 bg-blue-500 rounded-full relative"></span>
            <span className="text-xs font-bold tracking-widest uppercase text-blue-200">{t('hero.badge')}</span>
          </div>
          
          <h1 className="text-sm md:text-lg font-bold tracking-widest uppercase text-blue-200 mb-6 max-w-3xl" dir={dir}>
            {h1}
          </h1>

          {/* Slogan: visual subtitle only (not a heading) */}
          <div className="text-[12vw] md:text-[9vw] font-black tracking-tighter leading-[0.85] rtl:leading-[1.25] uppercase mb-8 mix-blend-difference" dir={dir}>
            <RevealText animate={false} text={t('hero.title.build')} />
            <RevealText animate={false} text={t('hero.title.digital')} className="text-blue-500 justify-center" />
            <RevealText animate={false} text={t('hero.title.experiences')} />
          </div>
          
          <p className="text-lg md:text-2xl text-slate-400 max-w-2xl font-medium leading-relaxed">
            {t('hero.desc')}
          </p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="mt-12 flex flex-wrap gap-4 justify-center"
          >
            <Link to={lp('/contact')} className="bg-blue-600 text-white px-8 py-4 rounded-full text-sm font-bold shadow-lg hover:bg-blue-700 transition w-fit flex items-center justify-center gap-2 magnetic">
              {t('hero.cta.start')}
            </Link>
            <Link to={lp('/portfolio')} className="bg-white/5 text-white border border-white/10 backdrop-blur-md px-8 py-4 rounded-full text-sm font-bold hover:bg-white/10 transition w-fit flex items-center justify-center magnetic">
              {t('hero.cta.portfolio')}
            </Link>
          </motion.div>

          <HeroServiceCards services={heroServices} />
        </motion.div>
      </section>

      {/* Marquee Section */}
      <div className="py-8 bg-blue-600 overflow-hidden flex whitespace-nowrap rotate-[-2deg] scale-110 relative z-20" dir="ltr">
        <motion.div 
          animate={{ x: [0, -1000] }} 
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex gap-8 text-4xl md:text-6xl font-black uppercase text-white/90"
        >
          <span>WEB DESIGN ✦ SEO OPTIMIZATION ✦ DIGITAL MARKETING ✦ MOBILE APPS ✦ BRANDING ✦ </span>
          {/* Visual repeats for the loop: browser only, hidden from screen readers. */}
          {marqueeClones && <span aria-hidden="true">WEB DESIGN ✦ SEO OPTIMIZATION ✦ DIGITAL MARKETING ✦ MOBILE APPS ✦ BRANDING ✦ </span>}
          {marqueeClones && <span aria-hidden="true">WEB DESIGN ✦ SEO OPTIMIZATION ✦ DIGITAL MARKETING ✦ MOBILE APPS ✦ BRANDING ✦ </span>}
        </motion.div>
      </div>

      {/* Clients: infinite moving cards */}
      <section className="py-24 bg-slate-950 w-full overflow-hidden" aria-labelledby="clients-title">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-12" dir={dir}>
          <Eyebrow>{language === 'ar' ? `عملاؤنا · ${clientCards.length}+ مشروع في سابقة الأعمال` : `Our clients · ${clientCards.length}+ projects in our portfolio`}</Eyebrow>
          <WordReveal as="h2" text={language === 'ar' ? 'شركات وثقت في ويب وورك' : 'Brands that trust Webwork'} className="text-4xl md:text-6xl font-black tracking-tighter block" />
        </div>
        <div className="space-y-6">
          <InfiniteCards items={clientRowA} speed={70} />
          <InfiniteCards items={clientRowB} speed={80} reverse />
        </div>
      </section>

      {/* About Storytelling */}
      <section className="py-32 md:py-48 px-6 md:px-12 max-w-[1400px] mx-auto relative z-10 w-full" dir={dir}>
        <h2 className="text-5xl md:text-[7vw] font-black leading-[0.9] rtl:leading-[1.25] tracking-tighter mb-12">
          <RevealText text={t('about.1')} />
          <RevealText text={t('about.2')} className="text-slate-400" />
          <RevealText text={t('about.3')} />
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-16">
          <div className="flex flex-col">
            <CountUp value="500+" className="text-7xl font-black text-blue-500 mb-4" />
            <span className="text-lg text-slate-400 font-bold uppercase tracking-widest">{t('stats.projects')}</span>
          </div>
          <div className="flex flex-col">
            <CountUp value="15+" className="text-7xl font-black text-blue-500 mb-4" />
            <span className="text-lg text-slate-400 font-bold uppercase tracking-widest">{t('stats.experience')}</span>
          </div>
          <div className="flex flex-col">
            <CountUp value="98%" className="text-7xl font-black text-blue-500 mb-4" />
            <span className="text-lg text-slate-400 font-bold uppercase tracking-widest">{t('stats.satisfaction')}</span>
          </div>
        </div>
      </section>

      {/* Capabilities: numbered practices */}
      <Capabilities groups={capabilityGroups} />

      {/* Platforms we build on */}
      <Platforms />

      {/* Horizontal Portfolio Scroll */}
      <section ref={horizontalScrollRef} className="relative h-[300vh] bg-slate-950 w-full" dir="ltr">
        <div className="sticky top-0 h-screen overflow-hidden flex items-center">
          <div className="absolute top-12 md:top-24 left-6 md:left-12 z-20" dir={dir}>
            <p className="text-blue-500 font-bold tracking-widest uppercase mb-4">{t('portfolio.label')}</p>
            <WordReveal as="h2" text={t('portfolio.title')} className="text-5xl md:text-7xl font-black tracking-tighter uppercase block" />
          </div>
          
          <div className="absolute top-12 md:top-24 right-6 md:right-12 z-20 flex items-center gap-4" dir={dir}>
            <button
              type="button"
              onClick={() => {
                if (horizontalScrollRef.current) {
                  const el = horizontalScrollRef.current as HTMLElement;
                  window.scrollBy({ top: -window.innerHeight, behavior: 'smooth' });
                }
              }}
              aria-label="Previous Project"
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-md hover:bg-blue-600 hover:border-transparent text-white transition-all cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (horizontalScrollRef.current) {
                  const el = horizontalScrollRef.current as HTMLElement;
                  window.scrollBy({ top: window.innerHeight, behavior: 'smooth' });
                }
              }}
              aria-label="Next Project"
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-md hover:bg-blue-600 hover:border-transparent text-white transition-all cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 rotate-180" />
            </button>

            <Link to={lp('/portfolio')} className="hidden md:flex items-center gap-2 text-xl font-bold hover:text-blue-500 transition-colors magnetic ml-2" dir={dir}>
              {dir === 'rtl' ? <>{t('portfolio.viewAll')} <ArrowLeft className="w-6 h-6" /></> : <>{t('portfolio.viewAll')} <ArrowUpRight className="w-6 h-6" /></>}
            </Link>
          </div>

          <motion.div style={{ x }} className="flex gap-12 px-6 md:px-12 pt-32 w-max">
            {portfolio.map((p, i) => (
              <Link 
                key={p.slug}
                to={lp(`/portfolio/${p.slug}`)}
                className="group relative w-[85vw] md:w-[60vw] h-[50vh] md:h-[65vh] shrink-0 block cursor-pointer"
                data-cursor-text="VIEW"
              >
                <div className="w-full h-full bg-slate-900 rounded-3xl overflow-hidden relative mb-8 border border-white/5 shadow-2xl">
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    src={p.img} 
                    alt={language === 'ar' ? p.altAr : p.altEn}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                  
                  <div className="absolute bottom-8 left-8 right-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                    <div>
                      <p className="text-blue-400 uppercase tracking-widest text-sm font-bold mb-2">{p.cat}</p>
                      <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-white group-hover:text-blue-400 transition-colors">{p.name}</h3>
                    </div>
                    <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-transparent transition-all backdrop-blur-md bg-white/5">
                      <ArrowUpRight className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sticky-on-scroll highlights: web, SEO, 360 */}
      <StickyShowcase />

      {/* Case studies with big numbers */}
      <CaseStudies />

      {/* How we work (scroll-highlighted steps) */}
      <HowWeWork steps={[1, 2, 3].map(n => ({ title: t(`process.${n}.title`), desc: t(`process.${n}.desc`) }))} />

      {/* FAQ + final CTA */}
      <HomeFaq />
      <FinalCta />

      {/* Instant WhatsApp Inquiry Form */}
      <WhatsAppContactForm />
      
    </div>
  );
}


function parseBlocks(raw: any): RowData[] {
  try {
    const blocks = typeof raw === 'string' ? JSON.parse(raw) : raw;
    return Array.isArray(blocks) && blocks.length > 0 && blocks[0].columns ? blocks : [];
  } catch {
    return [];
  }
}

export default function Home() {
  const { t, dir, language } = useLanguage();
  const data = useSiteData();
  // Home content comes from the CMS "home" page (server-rendered, no client fetch).
  const homePage = getCmsPage(data, 'home');
  const pageBlocks = parseBlocks(homePage?.blocks);
  // H1 is editable in the CMS (page "home": H1 EN / H1 AR).
  const h1 = nonEmpty(language === 'ar' ? homePage?.h1Ar : homePage?.h1En) || HOME_H1[language];

  if (pageBlocks.length > 0) {
    return (
      <div className="flex flex-col min-h-screen font-sans" dir={dir}>
        <DynamicPageRenderer blocks={pageBlocks} h1={h1} />
        <WhatsAppContactForm />
      </div>
    );
  }

  return <LegacyHome t={t} dir={dir} h1={h1} />;
}
