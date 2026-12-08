import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../lib/LanguageContext.tsx';
import { useSiteData } from '../lib/siteData.tsx';
import { getPortfolio } from '../lib/content.ts';
import { seoResults } from '../data/seoResults.ts';

const MotionLink = motion.create(Link);

export default function Portfolio() {
  const { t, language, lp } = useLanguage();
  const isAr = language === 'ar';
  const data = useSiteData();
  // Static projects merged with CMS items (one card per site; real screenshots preferred).
  const items = getPortfolio(data);

  return (
    <div className="flex flex-col min-h-screen font-sans bg-slate-950 text-white pt-32">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        <div className="mb-20 text-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-blue-500 font-bold tracking-widest uppercase mb-4"
          >
            {t('portfolio.page.label')}
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter uppercase"
          >
            {t('portfolio.page.title')}
          </motion.h1>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pb-32" dir="ltr">
          {items.map((p, i) => (
            <MotionLink 
              to={lp(`/portfolio/${p.slug}`)}
              key={p.slug}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.1 }}
              className="group relative cursor-pointer block"
              data-cursor-text="VIEW"
            >
              <div className="w-full aspect-[4/3] bg-slate-900 rounded-3xl overflow-hidden relative mb-6">
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  src={p.img} 
                  alt={language === 'ar' ? p.altAr : p.altEn}
                  width={1440}
                  height={900}
                  loading={i < 2 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-3xl font-black uppercase tracking-tighter mb-2 group-hover:text-blue-500 transition-colors">{p.name}</h2>
                  <p className="text-slate-400 uppercase tracking-widest text-xs font-bold">{p.cat}</p>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-transparent transition-all">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
            </MotionLink>
          ))}
        </div>

        {/* SEO results: real Google Search Console screenshots */}
        <section id="seo-results" className="pb-32" aria-labelledby="seo-results-title">
          <div className="mb-12 text-center">
            <p className="text-blue-500 font-bold tracking-widest uppercase mb-4">{isAr ? 'سابقة أعمال السيو' : 'SEO portfolio'}</p>
            <h2 id="seo-results-title" className="text-4xl md:text-6xl font-black tracking-tighter">
              {isAr ? 'نتائج حقيقية من Google Search Console' : 'Real results from Google Search Console'}
            </h2>
            <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
              {isAr
                ? 'لقطات شاشة من تقرير الأداء في Search Console لمواقع عملاء نعمل على السيو الخاص بها: النقرات ومرات الظهور ومتوسط الترتيب في بحث جوجل.'
                : 'Screenshots of the Search Console performance report for client sites we handle SEO for: clicks, impressions and average position in Google Search.'}
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {seoResults.map(r => (
              <article key={r.domain} className="bg-slate-900/60 border border-white/10 rounded-3xl p-6">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-2xl font-black tracking-tight" dir="ltr">{r.domain}</h3>
                  <span className="text-xs text-slate-400">{isAr ? r.periodAr : r.periodEn}</span>
                </div>
                <dl className="grid grid-cols-3 gap-3 mb-5 text-center">
                  <div className="bg-white/5 rounded-2xl p-3"><dt className="text-xs text-slate-400">{isAr ? 'نقرات' : 'Clicks'}</dt><dd className="text-2xl font-black text-blue-400" dir="ltr">{r.clicks}</dd></div>
                  <div className="bg-white/5 rounded-2xl p-3"><dt className="text-xs text-slate-400">{isAr ? 'مرات الظهور' : 'Impressions'}</dt><dd className="text-2xl font-black text-indigo-300" dir="ltr">{r.impressions}</dd></div>
                  <div className="bg-white/5 rounded-2xl p-3"><dt className="text-xs text-slate-400">{isAr ? 'متوسط الترتيب' : 'Avg. position'}</dt><dd className="text-2xl font-black" dir="ltr">{r.position}</dd></div>
                </dl>
                <a href={r.img} target="_blank" rel="noopener" className="block rounded-xl overflow-hidden bg-white">
                  <img src={r.img} alt={isAr ? `تقرير أداء Search Console لموقع ${r.domain}` : `Search Console performance report for ${r.domain}`} width={1089} height={313} loading="lazy" decoding="async" className="w-full h-auto" />
                </a>
                <div className="flex flex-wrap gap-4 mt-4 text-sm font-bold">
                  {r.portfolioSlug && <Link to={lp(`/portfolio/${r.portfolioSlug}`)} className="text-blue-400 hover:text-blue-300">{isAr ? 'تفاصيل المشروع' : 'Project details'}</Link>}
                  <a href={r.url} target="_blank" rel="noopener" className="text-slate-300 hover:text-white">{isAr ? 'زيارة الموقع' : 'Visit site'} ↗</a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
