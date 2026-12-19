import { Link, useParams } from 'react-router-dom';
import { useSiteData } from '../lib/siteData.tsx';
import { useLanguage } from '../lib/LanguageContext.tsx';
import { findAuthor, postsByAuthor } from '../lib/content.ts';
import PostCard from '../components/blog/PostCard.tsx';
import NotFound from './NotFound.tsx';

// /blog/author/:author and /ar/blog/author/:author. Author data: src/data/authors.ts.
// ProfilePage JSON-LD and head tags are server-rendered (src/lib/seo.ts).
export default function BlogAuthor() {
  const { author: slug } = useParams<{ author: string }>();
  const { language, dir } = useLanguage();
  const data = useSiteData();
  const ar = language === 'ar';
  const author = slug ? findAuthor(slug) : null;
  const posts = author ? postsByAuthor(data, author.slug, language) : [];
  if (!author || !posts.length) return <NotFound />;
  const name = ar ? author.nameAr : author.nameEn;

  return (
    <div className="min-h-screen bg-slate-950 text-white pt-28 md:pt-36 pb-24" dir={dir}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <nav aria-label={ar ? 'مسار التنقل' : 'Breadcrumb'} className="flex items-center gap-2 text-sm text-slate-400 mb-8 font-medium">
          <Link to={ar ? '/ar/' : '/'} className="hover:text-blue-400">{ar ? 'الرئيسية' : 'Home'}</Link>
          <span className="text-slate-600">/</span>
          <Link to={ar ? '/ar/blog' : '/blog'} className="hover:text-blue-400">{ar ? 'المدونة' : 'Blog'}</Link>
          <span className="text-slate-600">/</span>
          <span className="text-slate-300">{name}</span>
        </nav>

        <header className="flex flex-col sm:flex-row gap-6 items-start max-w-3xl mb-12">
          <img src={author.photo} alt={name} width={112} height={112} className="w-28 h-28 rounded-full object-contain bg-white p-2 shrink-0" />
          <div>
            <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-2">{name}</h1>
            <p className="text-blue-400 font-bold mb-4">{ar ? author.roleAr : author.roleEn}</p>
            <p className="text-slate-300 leading-relaxed">{ar ? author.bioAr : author.bioEn}</p>
            {author.linkedin && (
              <a href={author.linkedin} target="_blank" rel="noopener noreferrer me" className="inline-block mt-4 text-blue-400 hover:text-blue-300 underline">LinkedIn</a>
            )}
          </div>
        </header>

        <h2 className="text-2xl font-black mb-8">{ar ? `مقالات ${name} (${posts.length})` : `Articles by ${name} (${posts.length})`}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map(p => <PostCard key={p.id} post={p} />)}
        </div>
      </div>
    </div>
  );
}
