import { Link, useParams } from 'react-router-dom';
import { ChevronRight, ExternalLink, MessageCircle } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext.tsx';
import { useSiteData } from '../lib/siteData.tsx';
import { getPortfolio, getPortfolioItem, nonEmpty } from '../lib/content.ts';
import { whatsappLink } from '../lib/siteConfig.ts';
import NotFound from './NotFound.tsx';

// One page per portfolio project (/portfolio/:slug and /ar/portfolio/:slug).
// CreativeWork + BreadcrumbList JSON-LD is rendered on the server from src/lib/seo.ts.
export default function PortfolioItem() {
  const { slug } = useParams<{ slug: string }>();
  const { language, lp } = useLanguage();
  const data = useSiteData();
  const item = slug ? getPortfolioItem(data, slug) : null;
  if (!item) return <NotFound />;

  const isAr = language === 'ar';
  const host = item.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const description = nonEmpty(isAr ? item.descriptionAr : item.descriptionEn);
  const more = getPortfolio(data).filter(p => p.slug !== item.slug && p.cat === item.cat).slice(0, 3);
  const others = more.length ? more : getPortfolio(data).filter(p => p.slug !== item.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-28 pb-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12">
        <nav aria-label={isAr ? 'مسار التنقل' : 'Breadcrumb'} className="mb-8 text-sm text-slate-400 flex items-center gap-2">
          <Link to={lp('/')} className="hover:text-blue-500 transition-colors">{isAr ? 'الرئيسية' : 'Home'}</Link>
          <ChevronRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          <Link to={lp('/portfolio')} className="hover:text-blue-500 transition-colors">{isAr ? 'أعمالنا' : 'Portfolio'}</Link>
          <ChevronRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          <span className="text-slate-200">{item.name}</span>
        </nav>

        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-blue-500 font-bold tracking-widest uppercase mb-3 text-sm">{item.cat}</p>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter uppercase">{item.name}</h1>
          </div>
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 bg-white text-slate-950 px-6 py-3 rounded-full text-sm font-bold hover:bg-blue-600 hover:text-white transition-colors w-fit"
            >
              {isAr ? 'زيارة الموقع' : 'Visit website'} <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </header>

        <div className="w-full aspect-[16/10] bg-slate-900 rounded-3xl overflow-hidden mb-12 border border-white/5">
          <img
            src={item.img}
            alt={isAr ? item.altAr : item.altEn}
            width={1440}
            height={900}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>

        <section className="max-w-3xl mb-16">
          <h2 className="text-3xl font-bold mb-4 text-blue-400">{isAr ? 'عن المشروع' : 'About the project'}</h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            {description ||
              (isAr
                ? `صممت ويب وورك موقع ${item.name} ضمن مشاريع ${item.cat}. يمكنك زيارة الموقع المباشر على ${host}.`
                : `Webwork designed and built the ${item.name} website (${item.cat}). You can visit the live site at ${host}.`)}
          </p>
          <a
            href={whatsappLink(isAr ? `مرحبًا، شفت شغلكم في موقع ${item.name} وعايز عرض سعر لموقع مشابه` : `Hello, I saw your work on ${item.name} and would like a quote for a similar website`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-3 rounded-full font-bold transition-colors"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" />
            {isAr ? 'عايز موقع زي ده؟ كلمنا على واتساب' : 'Want a site like this? Chat on WhatsApp'}
          </a>
        </section>

        {others.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold mb-8">{isAr ? 'أعمال أخرى' : 'More work'}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {others.map(p => (
                <Link key={p.slug} to={lp(`/portfolio/${p.slug}`)} className="group block bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-blue-500 transition-colors">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img src={p.img} alt={isAr ? p.altAr : p.altEn} width={1440} height={900} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg">{p.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">{p.cat}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
