/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './lib/AuthContext.tsx';
import { LanguageProvider } from './lib/LanguageContext.tsx';
import { SiteDataProvider, SiteData } from './lib/siteData.tsx';
import MainLayout from './components/MainLayout.tsx';

// Public pages are imported eagerly so they can be rendered on the server
// and hydrated without a loading state.
import NotFound from './pages/NotFound.tsx';
import { lazyPage } from './lib/lazyPage.tsx';
import { pageKeyFor, type PageKey } from './lib/routePages.ts';

// Each public page is its own chunk, so a visitor downloads the code of the page they open
// (e.g. the Markdown renderer only on articles). See lazyPage for how SSR and hydration stay in sync.
const Home = lazyPage(() => import('./pages/Home.tsx'));
const Portfolio = lazyPage(() => import('./pages/Portfolio.tsx'));
const PortfolioItem = lazyPage(() => import('./pages/PortfolioItem.tsx'));
const Services = lazyPage(() => import('./pages/Services.tsx'));
const ServiceDetails = lazyPage(() => import('./pages/ServiceDetails.tsx'));
const LandingPage = lazyPage(() => import('./pages/LandingPage.tsx'));
const Blog = lazyPage(() => import('./pages/Blog.tsx'));
const BlogPost = lazyPage(() => import('./pages/BlogPost.tsx'));
const BlogCategory = lazyPage(() => import('./pages/BlogCategory.tsx'));
const BlogAuthor = lazyPage(() => import('./pages/BlogAuthor.tsx'));
const Contact = lazyPage(() => import('./pages/Contact.tsx'));

const PAGES: Record<PageKey, { preload(): Promise<unknown> }> = {
  Home, Portfolio, PortfolioItem, Services, ServiceDetails, LandingPage, Blog, BlogPost, BlogCategory, BlogAuthor, Contact,
};

/** Loads the chunk of the page a public URL shows (called before hydration). */
export function preloadPageFor(pathname: string): Promise<unknown> {
  const key = pageKeyFor(pathname);
  return key ? PAGES[key].preload() : Promise.resolve();
}

// Admin is client-only and code-split.
const AdminLayout = lazy(() => import('./components/AdminLayout.tsx'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard.tsx'));
const AdminPages = lazy(() => import('./pages/AdminPages.tsx'));
const AdminPageBuilder = lazy(() => import('./pages/AdminPageBuilder.tsx'));
const AdminSettings = lazy(() => import('./pages/AdminSettings.tsx'));
const AdminLogin = lazy(() => import('./pages/AdminLogin.tsx'));
const AdminPortfolio = lazy(() => import('./pages/AdminPortfolio.tsx'));
const AdminServices = lazy(() => import('./pages/AdminServices.tsx'));
const AIArticleGenerator = lazy(() => import('./pages/AIArticleGenerator.tsx'));

const LoadingFallback = () => (
  <div className="min-h-screen bg-slate-950 flex items-center justify-center">
    <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
  </div>
);

/** Must be rendered inside a router (BrowserRouter in the browser, StaticRouter on the server). */
export default function App({ data }: { data: SiteData }) {
  return (
    <SiteDataProvider data={data}>
      <LanguageProvider>
        <AuthProvider>
          <Suspense fallback={<LoadingFallback />}>
            <Routes>
              <Route element={<MainLayout />}>
                {/* English Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/portfolio/:slug" element={<PortfolioItem />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:id" element={<ServiceDetails />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/category/:category" element={<BlogCategory />} />
                <Route path="/blog/author/:author" element={<BlogAuthor />} />
                <Route path="/blog/:slug" element={<BlogPost />} />
                <Route path="/contact" element={<Contact />} />

                {/* Arabic Routes */}
                <Route path="/ar" element={<Home />} />
                <Route path="/ar/portfolio" element={<Portfolio />} />
                <Route path="/ar/portfolio/:slug" element={<PortfolioItem />} />
                <Route path="/ar/services" element={<Services />} />
                <Route path="/ar/services/:id" element={<ServiceDetails />} />
                <Route path="/ar/blog" element={<Blog />} />
                <Route path="/ar/blog/category/:category" element={<BlogCategory />} />
                <Route path="/ar/blog/author/:author" element={<BlogAuthor />} />
                <Route path="/ar/blog/:slug" element={<BlogPost />} />
                <Route path="/ar/contact" element={<Contact />} />
                {/* Arabic landing pages, e.g. /ar/تصميم-مواقع-القاهرة (unknown slugs render the 404 page) */}
                <Route path="/ar/:landing" element={<LandingPage />} />

                {/* 404 Route */}
                <Route path="*" element={<NotFound />} />
              </Route>

              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<AdminDashboard />} />
                <Route path="pages" element={<AdminPages />} />
                <Route path="pages/new" element={<AdminPageBuilder />} />
                <Route path="pages/:id/edit" element={<AdminPageBuilder />} />
                <Route path="settings" element={<AdminSettings />} />
                <Route path="portfolio" element={<AdminPortfolio />} />
                <Route path="services" element={<AdminServices />} />
                <Route path="ai-writer" element={<AIArticleGenerator />} />
              </Route>
            </Routes>
          </Suspense>
        </AuthProvider>
      </LanguageProvider>
    </SiteDataProvider>
  );
}
