import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../lib/LanguageContext.tsx';
import { portfolioData } from '../data/portfolio.ts';
import { seoResults } from '../data/seoResults.ts';
import TiltCard from './ui/TiltCard.tsx';
import vr360Img from '../assets/showcase/vr360-safa.webp';

// "Sticky on scroll" showcase: on desktop each card enters with its own colour band and then
// stays pinned while the next band scrolls in, so all three end up side by side. Pure CSS
// (position: sticky), so it works without JavaScript and during SSR. Mobile shows a simple stack.
// The heading and cards are rendered once; only the CSS changes between mobile and desktop, so
// crawlers and screen readers get a single copy. The colour bands are empty decorative boxes.
export default function StickyShowcase() {
  const { language, lp } = useLanguage();
  const isAr = language === 'ar';

  const web = portfolioData.find(p => p.slug === 'clh-egypt');
  const seo = seoResults.find(r => r.domain === 'safalighting.com');

  const cards = [
    {
      key: 'web',
      label: isAr ? 'تصميم المواقع والمتاجر' : 'Web design & e-commerce',
      title: isAr ? 'متجر CLH Egypt' : 'CLH Egypt online store',
      text: isAr ? 'متجر إلكتروني كامل من التصميم للإطلاق.' : 'A full online store, from design to launch.',
      img: web?.img || '',
      to: lp('/portfolio/clh-egypt'),
      cta: isAr ? 'شاهد المشروع' : 'View project',
    },
    {
      key: 'seo',
      label: isAr ? 'السيو' : 'SEO',
      title: isAr ? `${seo?.clicks} نقرة من جوجل` : `${seo?.clicks} clicks from Google`,
      text: isAr ? `safalighting.com — ${seo?.periodAr}، من Search Console.` : `safalighting.com — ${seo?.periodEn}, from Search Console.`,
      img: seo?.img || '',
      to: lp('/portfolio#seo-results'),
      cta: isAr ? 'نتائج السيو' : 'SEO results',
    },
    {
      key: 'vr',
      label: isAr ? 'جولات 360 درجة' : '360° virtual tours',
      title: isAr ? 'جولة معرض صفا للإضاءة' : 'Safa Lighting showroom tour',
      text: isAr ? 'جولة افتراضية يلف فيها العميل المعرض من موبايله.' : 'A virtual tour customers can walk through from their phone.',
      img: vr360Img,
      to: lp('/services/360-vr#live-work'),
      cta: isAr ? 'جرّب الجولة' : 'Try the tour',
    },
  ];

  const bands = ['bg-[#0b1224]', 'bg-blue-700', 'bg-indigo-800', 'bg-slate-950'];

  const Card = ({ c }: { c: typeof cards[number] }) => (
    <TiltCard className="rounded-3xl">
    <Link to={c.to} className="group block bg-white text-slate-900 rounded-3xl overflow-hidden shadow-2xl shadow-black/40">
      <div className="aspect-[16/10] bg-slate-100 overflow-hidden">
        <img src={c.img} alt={c.title} loading="lazy" decoding="async" width={900} height={560} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
      </div>
      <div className="p-6">
        <div className="text-xs font-black uppercase tracking-widest text-blue-600 mb-2">{c.label}</div>
        <h3 className="text-2xl font-black leading-tight mb-2">{c.title}</h3>
        <p className="text-slate-600 text-sm mb-4">{c.text}</p>
        <span className="inline-flex items-center gap-1 font-bold text-sm text-blue-600">{c.cta} <ArrowUpRight className="w-4 h-4" /></span>
      </div>
    </Link>
    </TiltCard>
  );

  const heading = (
    <div className="text-center px-6">
      <p className="text-blue-400 font-bold tracking-widest uppercase mb-4">{isAr ? 'شغلنا' : 'Our work'}</p>
      <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white">{isAr ? 'مواقع، سيو، وجولات 360' : 'Websites, SEO and 360 tours'}</h2>
    </div>
  );

  return (
    <section aria-label={isAr ? 'نماذج من أعمالنا' : 'Highlights of our work'} className="w-full relative bg-[#0b1224] py-24 lg:py-0 lg:bg-transparent">
      {/* Desktop only: colour bands that set the scroll length (decorative). */}
      <div className="hidden lg:block" aria-hidden="true">
        {bands.map(b => <div key={b} className={`${b} h-screen`} />)}
      </div>

      <div className="lg:absolute lg:inset-x-0 lg:top-24">{heading}</div>

      {/* Mobile: plain stack. Desktop: column i starts at band i and its card stays pinned. */}
      <div className="mt-10 lg:mt-0 lg:absolute lg:inset-0 lg:pointer-events-none">
        <div className="px-6 space-y-8 max-w-xl mx-auto lg:space-y-0 lg:max-w-[1400px] lg:h-full lg:px-12 lg:grid lg:grid-cols-3 lg:gap-8">
          {cards.map((c, i) => (
            <div key={c.key} className="lg:pt-[var(--pt)]" style={{ ['--pt' as any]: `calc(${i * 100}vh + ${i === 0 ? '40vh' : '20vh'})` }}>
              <div className="lg:sticky lg:top-[20vh] pointer-events-auto">
                <Card c={c} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
