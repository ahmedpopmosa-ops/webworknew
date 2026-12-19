import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useSiteData } from '../lib/siteData.tsx';
import { useLanguage } from '../lib/LanguageContext.tsx';
import { postsInCategory, blogCategoriesFor } from '../lib/content.ts';
import { blogCategories, blogCategoryPath } from '../data/blogCategories.ts';
import PostCard from '../components/blog/PostCard.tsx';
import NotFound from './NotFound.tsx';

// /blog/category/:category and /ar/blog/category/:category. Title, description and
// CollectionPage JSON-LD are server-rendered from the same data (src/lib/seo.ts).
export default function BlogCategory() {
  const { category } = useParams<{ category: string }>();
  const { language, dir } = useLanguage();
  const data = useSiteData();
  const ar = language === 'ar';
  const cat = blogCategories.find(c => c.slug === category);
  const posts = cat ? postsInCategory(data, cat.slug, language) : [];
  if (!cat || !posts.length) return <NotFound />;
  const service = ar ? cat.serviceAr : cat.serviceEn;
  const others = blogCategoriesFor(data, language).filter(c => c.cat.slug !== cat.slug);

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-28 md:pt-36 pb-24" dir={dir}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <nav aria-label={ar ? 'مسار التنقل' : 'Breadcrumb'} className="flex items-center gap-2 text-sm text-slate-400 mb-8 font-medium">
          <Link to={ar ? '/ar/' : '/'} className="hover:text-blue-400">{ar ? 'الرئيسية' : 'Home'}</Link>
          <span className="text-slate-600">/</span>
          <Link to={ar ? '/ar/blog' : '/blog'} className="hover:text-blue-400">{ar ? 'المدونة' : 'Blog'}</Link>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">{ar ? cat.nameAr : cat.nameEn}</span>
        </nav>

        <header className="max-w-3xl mb-12">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6">{ar ? cat.nameAr : cat.nameEn}</h1>
          <p className="text-lg text-slate-300 leading-relaxed mb-6">{ar ? cat.introAr : cat.introEn}</p>
          <Link to={service.path} className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-6 py-3 rounded-full transition-colors">
            {service.label} <ArrowUpRight className="w-4 h-4" />
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(p => <PostCard key={p.id} post={p} />)}
        </div>

        {others.length > 0 && (
          <nav aria-label={ar ? 'تصنيفات أخرى' : 'Other categories'} className="mt-16 pt-8 border-t border-white/10">
            <h2 className="text-lg font-bold mb-4">{ar ? 'تصنيفات أخرى' : 'Other categories'}</h2>
            <ul className="flex flex-wrap gap-2">
              {others.map(({ cat: c, count }) => (
                <li key={c.slug}>
                  <Link to={blogCategoryPath(c.slug, language)} className="inline-block px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-slate-300 hover:text-white hover:border-blue-500">
                    {ar ? c.nameAr : c.nameEn} ({count})
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </div>
  );
}
