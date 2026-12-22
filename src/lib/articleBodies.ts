// Article bodies (Markdown, FAQs, secondary keywords) are kept out of the main JavaScript bundle: the list data in
// src/data/articlesData.ts has empty content. The server registers every body at start-up
// (src/entry-server.tsx); the browser gets the current article's body inside window.__INITIAL_DATA__
// and fetches others from /article-bodies/<id>.json when the visitor navigates to them.
export interface ArticleBody {
  content: string;
  faqs: { question: string; answer: string }[];
  secondaryKeywords?: string[];
}

const bodies = new Map<string, ArticleBody>();

export function registerArticleBodies(list?: Record<string, ArticleBody> | null) {
  if (!list) return;
  for (const [id, body] of Object.entries(list)) bodies.set(id, body);
}

export const getArticleBody = (id: string) => bodies.get(id);

const pending = new Map<string, Promise<void>>();
/** Loads one article body in the browser (deduplicated). */
export function loadArticleBody(id: string): Promise<void> {
  if (bodies.has(id)) return Promise.resolve();
  if (!pending.has(id)) {
    pending.set(id, fetch(`/article-bodies/${encodeURIComponent(id)}.json`)
      .then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((b: ArticleBody) => { bodies.set(id, b); })
      .finally(() => pending.delete(id)));
  }
  return pending.get(id)!;
}
