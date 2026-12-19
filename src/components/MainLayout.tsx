import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext.tsx';
import { Menu, X, MessageCircle, Phone, Globe } from 'lucide-react';
import { useState, useEffect, useMemo, useRef, Suspense } from 'react';
import { useSiteData } from '../lib/siteData.tsx';
import { getConfig, whatsappLink, telLink } from '../lib/siteConfig.ts';
import { resolveRoute, switchLanguagePath, safeDecode } from '../lib/seo.ts';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import CustomCursor from './CustomCursor.tsx';
import Lenis from 'lenis';
import { cn } from '../lib/utils.ts';

import { useLanguage } from '../lib/LanguageContext.tsx';
import Logo from './Logo.tsx';
import { BUSINESS, isSet } from '../lib/business.ts';

// Footer social links come from BUSINESS.sameAs, so nothing shows until real profile URLs are added.
const SOCIAL_LABELS: [RegExp, string, string][] = [
  [/facebook\.com/, 'FB', 'Facebook'], [/instagram\.com/, 'IG', 'Instagram'], [/linkedin\.com/, 'IN', 'LinkedIn'],
  [/(twitter|x)\.com/, 'X', 'X (Twitter)'], [/behance\.net/, 'BE', 'Behance'], [/tiktok\.com/, 'TT', 'TikTok'], [/youtube\.com/, 'YT', 'YouTube'],
];
const SOCIALS = BUSINESS.sameAs.filter(isSet).map(url => {
  const hit = SOCIAL_LABELS.find(([re]) => re.test(url));
  return { url, short: hit?.[1] || 'WEB', name: hit?.[2] || url };
});

export default function MainLayout() {
  const { user, logout } = useAuth();
  const { t, language, dir, lp } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const data = useSiteData();
  const path = safeDecode(location.pathname);
  const routeMeta = useMemo(() => resolveRoute(path, data, getConfig()), [path, data]);
  const otherLangPath = useMemo(() => switchLanguagePath(path, data, getConfig()), [path, data]);
  const waHref = whatsappLink(routeMeta.whatsappMessage);
  const firstRender = useRef(true);

  // Keep <head> in sync on client-side navigation (the first page load is server-rendered).
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    document.title = routeMeta.title;
    const setMeta = (sel: string, attr: string, value: string | null) => {
      const el = document.head.querySelector(sel);
      if (el && value) el.setAttribute(attr, value);
    };
    setMeta('meta[name="description"]', 'content', routeMeta.description);
    setMeta('meta[name="robots"]', 'content', routeMeta.robots);
    setMeta('link[rel="canonical"]', 'href', routeMeta.canonical);
    window.scrollTo(0, 0);
  }, [routeMeta]);

  useEffect(() => {
    
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      lenis.destroy();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans selection:bg-blue-600 selection:text-white" dir={dir}>
      <CustomCursor />
      <header className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 border-b",
        scrolled ? "h-20 bg-slate-950/80 backdrop-blur-xl border-white/10 shadow-2xl" : "h-24 bg-transparent border-transparent"
      )}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link to={lp('/')} aria-label={language === 'ar' ? 'webwork - ويب وورك، الصفحة الرئيسية' : 'Webwork - Home'} className="flex items-center gap-3 group magnetic transition-colors">
              <Logo className="h-8 w-auto" />
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-300">
            <Link to={lp('/')} className="hover:text-white transition-colors relative group magnetic">
              {t('nav.home')}
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
            </Link>
            <Link to={lp('/services')} className="hover:text-white transition-colors relative group magnetic">
              {t('nav.services')}
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
            </Link>
            <Link to={lp('/portfolio')} className="hover:text-white transition-colors relative group magnetic">
              {t('nav.portfolio')}
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
            </Link>
            <Link to={lp('/blog')} className="hover:text-white transition-colors relative group magnetic">
              {t('nav.blog')}
              <span className="absolute -bottom-1 right-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-6">
            <Link
              to={otherLangPath}
              hrefLang={language === 'en' ? 'ar' : 'en'}
              lang={language === 'en' ? 'ar' : 'en'}
              className="text-sm font-bold text-white border border-white/25 hover:border-white hover:bg-white/10 rounded-full px-4 py-2 transition-colors flex items-center gap-2"
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
              {language === 'en' ? 'العربية' : 'English'}
            </Link>
            {user && (
              <>
                <Link to="/admin" className="text-sm font-bold text-slate-300 hover:text-white magnetic">{t('nav.dashboard')}</Link>
                <button onClick={logout} className="text-sm font-bold text-red-400 hover:text-red-300 magnetic">{t('nav.logout')}</button>
              </>
            )}
            <Link to={lp('/contact')} className="bg-white text-slate-950 px-6 py-3 rounded-full text-sm font-bold hover:bg-blue-600 hover:text-white transition-all transform hover:scale-105 active:scale-95 magnetic">
              {t('nav.startProject')}
            </Link>
          </div>

          {/* Mobile: click-to-call + language + menu */}
          <div className="md:hidden flex items-center gap-2 relative z-[60]">
            <a
              href={telLink()}
              className="flex items-center gap-1.5 bg-emerald-700 text-white rounded-full px-3 py-2 text-xs font-bold"
              aria-label={language === 'ar' ? 'اتصل بنا الآن' : 'Call us now'}
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>{language === 'ar' ? 'اتصل' : 'Call'}</span>
            </a>
            <Link
              to={otherLangPath}
              hrefLang={language === 'en' ? 'ar' : 'en'}
              lang={language === 'en' ? 'ar' : 'en'}
              className="text-xs font-bold text-white border border-white/30 rounded-full px-3 py-2"
            >
              {language === 'en' ? 'العربية' : 'EN'}
            </Link>
            <button
              className="p-2 text-white magnetic"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? (language === 'ar' ? 'إغلاق القائمة' : 'Close menu') : (language === 'ar' ? 'فتح القائمة' : 'Open menu')}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'circle(0% at top left)' }}
            animate={{ opacity: 1, clipPath: 'circle(150% at top left)' }}
            exit={{ opacity: 0, clipPath: 'circle(0% at top left)' }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 bg-blue-600 z-[55] flex flex-col justify-center items-center text-white"
          >
            <nav className="flex flex-col items-center gap-8 text-4xl font-black">
              {[
                { name: t('nav.home'), path: lp('/') },
                { name: t('nav.services'), path: lp('/services') },
                { name: t('nav.portfolio'), path: lp('/portfolio') },
                { name: t('nav.blog'), path: lp('/blog') },
                { name: t('nav.contact'), path: lp('/contact') }
              ].map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <Link to={item.path} className="hover:text-slate-900 transition-colors" onClick={() => setMobileMenuOpen(false)}>
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + 5 * 0.1 }}
                className="mt-8"
              >
                <Link
                  to={otherLangPath}
                  hrefLang={language === 'en' ? 'ar' : 'en'}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl text-blue-200 border border-blue-200/40 rounded-full px-6 py-2 inline-flex items-center gap-2"
                >
                  <Globe className="w-5 h-5" aria-hidden="true" />
                  {language === 'en' ? 'العربية' : 'English'}
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      
      <main className="w-full flex-1 flex flex-col bg-slate-950">
        {/* Pages load as separate chunks; keep the header and footer while one loads. */}
        {/* reducedMotion="user": Framer Motion skips transform animations when the OS asks for reduced motion. */}
        <MotionConfig reducedMotion="user">
          <Suspense fallback={<div className="min-h-screen" />}>
            <Outlet />
          </Suspense>
        </MotionConfig>
      </main>

      <footer className="bg-slate-950 text-white pt-32 pb-12 px-6 md:px-12 border-t border-white/10 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col items-center text-center mb-24">
            <h2 className="text-7xl md:text-[10vw] font-black tracking-tighter leading-none mb-8 uppercase">
              {language === 'en' ? (
                <>LET'S <span className="text-blue-500">{t('footer.talk')}</span></>
              ) : (
                <><span className="text-blue-500">{t('footer.talk')}</span></>
              )}
            </h2>
            <Link to={lp('/contact')} className="group flex items-center justify-center w-40 h-40 bg-blue-600 rounded-full text-white font-bold hover:scale-110 transition-transform duration-500 magnetic">
              <span className="group-hover:hidden text-lg text-center leading-tight px-4">{t('nav.startProject')}</span>
              <span className="hidden group-hover:block text-2xl">{dir === 'rtl' ? '←' : '→'}</span>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-white/10 pt-12">
            <div className="col-span-1 md:col-span-2">
              <Link to={lp('/')} aria-label={language === 'ar' ? 'webwork - ويب وورك، الصفحة الرئيسية' : 'Webwork - Home'} className="inline-flex items-center gap-3 mb-6 transition-colors w-fit">
                <Logo className="h-10 w-auto" />
              </Link>
              <p className="text-slate-400 max-w-sm text-lg leading-relaxed">
                {t('footer.desc')}
              </p>
            </div>
            
            <div>
              <h3 className="text-xs uppercase tracking-widest text-slate-400 mb-6 font-bold">{t('footer.contact')}</h3>
              <ul className="space-y-4 text-slate-300">
                <li><a href="mailto:info@webwork-eg.com" className="hover:text-blue-400 transition-colors" dir="ltr">info@webwork-eg.com</a></li>
                <li><a href={telLink()} className="hover:text-blue-400 transition-colors" dir="ltr">+{getConfig().phoneNumber}</a></li>
                <li>
                  <a 
                    href={waHref} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="hover:text-emerald-400 text-emerald-400/90 transition-colors flex items-center gap-2 font-medium"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>{language === 'ar' ? 'واتساب: تواصل فوري' : 'WhatsApp Chat'}</span>
                  </a>
                </li>
                <li className="text-slate-400">{t('footer.cairo')}</li>
              </ul>
            </div>

            {SOCIALS.length > 0 && (
            <div>
              <h3 className="text-xs uppercase tracking-widest text-slate-400 mb-6 font-bold">{t('footer.socials')}</h3>
              <div className="flex gap-4 flex-wrap">
                {SOCIALS.map((s) => (
                  <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer me" aria-label={`Webwork on ${s.name}`} title={s.name} className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-sm font-bold hover:bg-white hover:text-slate-950 transition-all magnetic">
                    {s.short}
                  </a>
                ))}
              </div>
            </div>
            )}
          </div>
          
          <div className="mt-24 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-slate-400 font-medium">
            <p>{t('footer.rights').replace('{year}', String(new Date().getFullYear()))}</p>
            <p>{t('footer.built')}</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Action Button */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={language === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-emerald-700 hover:bg-emerald-600 text-white px-5 py-3.5 rounded-full shadow-2xl shadow-emerald-950/80 transition-all transform hover:scale-105 active:scale-95 group border border-emerald-400/30"
      >
        <MessageCircle className="w-6 h-6 fill-white text-emerald-600" />
        <span className="font-bold text-sm hidden sm:inline-block">
          {language === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
        </span>
      </a>
    </div>
  );
}
