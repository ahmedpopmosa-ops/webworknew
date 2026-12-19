// Which page component (src/pages/<Key>.tsx) a public URL renders. Shared by the browser
// (load that page's chunk before hydrating) and the server (<link rel="modulepreload"> for it).
// Must agree with the <Route> list in App.tsx.
export type PageKey =
  | 'Home' | 'Portfolio' | 'PortfolioItem' | 'Services' | 'ServiceDetails' | 'LandingPage'
  | 'Blog' | 'BlogPost' | 'BlogCategory' | 'BlogAuthor' | 'Contact';

export function pageKeyFor(pathname: string): PageKey | null {
  let p = pathname.split('?')[0];
  try { p = decodeURIComponent(p); } catch { /* keep raw */ }
  const ar = p === '/ar' || p.startsWith('/ar/');
  const seg = (ar ? p.slice(3) : p).split('/').filter(Boolean);
  const [a, b, c] = seg;
  if (seg.length === 0) return 'Home';
  if (a === 'portfolio') return seg.length === 1 ? 'Portfolio' : seg.length === 2 ? 'PortfolioItem' : null;
  if (a === 'services') return seg.length === 1 ? 'Services' : seg.length === 2 ? 'ServiceDetails' : null;
  if (a === 'contact' && seg.length === 1) return 'Contact';
  if (a === 'blog') {
    if (seg.length === 1) return 'Blog';
    if (seg.length === 3 && b === 'category' && c) return 'BlogCategory';
    if (seg.length === 3 && b === 'author' && c) return 'BlogAuthor';
    if (seg.length === 2) return 'BlogPost';
    return null;
  }
  if (ar && seg.length === 1) return 'LandingPage';
  return null;
}
