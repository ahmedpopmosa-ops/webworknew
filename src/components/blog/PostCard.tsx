import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, ArrowRight } from 'lucide-react';
import type { PostView } from '../../lib/content.ts';
import { categoryOfPost } from '../../lib/content.ts';
import { blogCategoryPath } from '../../data/blogCategories.ts';

/** Blog card used on category and author pages (same look as the cards on /blog). */
export default function PostCard({ post }: { post: PostView }) {
  const ar = post.lang === 'ar';
  const cat = categoryOfPost(post);
  return (
    <div className="relative h-full">
      <Link
        to={ar ? `/ar/blog/${post.slug}` : `/blog/${post.slug}`}
        className="group flex flex-col h-full rounded-3xl overflow-hidden bg-slate-900/60 border border-white/10 hover:border-blue-500/50 hover:bg-slate-900 transition-all duration-300 shadow-xl"
      >
        <div className="relative h-56 overflow-hidden bg-slate-800">
          <img loading="lazy" decoding="async" width={800} height={500} src={post.coverImage} alt={post.coverAlt}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        </div>
        <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{post.publishedAt}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{post.readTime}</span>
            </div>
            <h3 className="text-xl font-black text-white group-hover:text-blue-400 transition-colors leading-snug mb-3 line-clamp-2">{post.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 mb-6">{post.excerpt}</p>
          </div>
          <div className="pt-4 border-t border-white/10 flex items-center justify-between text-sm font-bold text-blue-400 group-hover:text-blue-300">
            <span>{ar ? 'قراءة المقال كاملاً' : 'Read Full Article'}</span>
            {ar ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </div>
        </div>
      </Link>
      {cat && (
        <Link to={blogCategoryPath(cat.slug, post.lang)}
          className="absolute top-4 end-4 bg-slate-950/80 backdrop-blur-md border border-white/10 text-xs font-bold text-blue-400 hover:text-white px-3 py-1 rounded-full">
          {ar ? cat.nameAr : cat.nameEn}
        </Link>
      )}
    </div>
  );
}
