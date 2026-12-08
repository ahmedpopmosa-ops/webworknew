import { Link } from 'react-router-dom';
import { useLanguage } from '../lib/LanguageContext.tsx';

// Rendered for unknown URLs. The server sends it with HTTP 404 and a noindex robots tag.
export default function NotFound() {
  const { language, lp } = useLanguage();
  const ar = language === 'ar';
  return (
    <div className="min-h-screen bg-slate-950 text-white pt-32 pb-20 flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-8xl font-black mb-4">404</h1>
      <p className="text-2xl text-slate-400 mb-8">{ar ? 'الصفحة غير موجودة' : 'Page Not Found'}</p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Link to={lp('/')} className="px-6 py-3 bg-blue-600 rounded-full font-bold hover:bg-blue-700 transition-colors">
          {ar ? 'العودة للرئيسية' : 'Go Home'}
        </Link>
        <Link to={lp('/services')} className="px-6 py-3 border border-white/20 rounded-full font-bold hover:bg-white/10 transition-colors">
          {ar ? 'خدماتنا' : 'Our Services'}
        </Link>
      </div>
    </div>
  );
}
