// CMS data shared by server rendering and the browser.
// The server loads it from PostgreSQL per request (cached, invalidated on every CMS write)
// and injects it as window.__INITIAL_DATA__ so hydration renders the same markup.
import { createContext, useContext, ReactNode } from 'react';

export interface PageRow {
  id?: number;
  slug: string;
  title: string;
  content?: string;
  blocks?: any;
  language?: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  metaTitleEn?: string | null;
  metaTitleAr?: string | null;
  metaDescriptionEn?: string | null;
  metaDescriptionAr?: string | null;
  h1En?: string | null;
  h1Ar?: string | null;
  robotsMeta?: string | null;
  socialImage?: string | null;
  status?: string;
  updatedAt?: string | null;
}

export interface PortfolioRow {
  id?: number;
  slug: string;
  title: string;
  category?: string | null;
  content?: string | null;
  image?: string | null;
  websiteUrl?: string | null;
  status?: string;
  metaTitleEn?: string | null;
  metaTitleAr?: string | null;
  metaDescriptionEn?: string | null;
  metaDescriptionAr?: string | null;
  imageAltEn?: string | null;
  imageAltAr?: string | null;
  descriptionEn?: string | null;
  descriptionAr?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface PostRow {
  id?: number;
  slug: string;
  title: string;
  excerpt?: string | null;
  content?: string | null;
  category?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  coverImage?: string | null;
  coverAlt?: string | null;
  language?: string | null;
  status?: string;
  publishedAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

export interface ServiceRow {
  id?: number;
  slug: string;
  data?: any; // ServiceOverride, see content.ts
  status?: string;
  updatedAt?: string | null;
}

export interface SiteData {
  pages: PageRow[];
  portfolio: PortfolioRow[];
  posts: PostRow[];
  services: ServiceRow[];
  /** Body of the article being viewed (server-rendered pages only). */
  articleBodies?: Record<string, import('./articleBodies.ts').ArticleBody>;
}

export const EMPTY_SITE_DATA: SiteData = { pages: [], portfolio: [], posts: [], services: [] };

declare global {
  interface Window {
    __INITIAL_DATA__?: SiteData;
  }
}

const SiteDataContext = createContext<SiteData>(EMPTY_SITE_DATA);

export function SiteDataProvider({ data, children }: { data: SiteData; children: ReactNode }) {
  return <SiteDataContext.Provider value={data}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  return useContext(SiteDataContext);
}
