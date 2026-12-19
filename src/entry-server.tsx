// Server-side rendering entry. Loaded by server.ts through Vite (dev) or from dist/ssr (production).
import { StrictMode } from 'react';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Writable } from 'node:stream';
import App from './App.tsx';
import type { SiteData } from './lib/siteData.tsx';
import { setServerConfig, SiteConfig, configFromEnv } from './lib/siteConfig.ts';
import { resolveRoute, listSitemapEntries } from './lib/seo.ts';
import { renderHead, renderAnalytics } from './lib/head.ts';
import { buildLlmsTxt, buildLlmsFullTxt } from './lib/llms.ts';
import { registerArticleBodies, getArticleBody } from './lib/articleBodies.ts';
import { articleBodies } from './data/articleBodies.ts';
import { getPost } from './lib/content.ts';

registerArticleBodies(articleBodies);

/** Body of the article a route shows, to embed in window.__INITIAL_DATA__ for hydration. */
export function articleBodiesForRoute(meta: { kind: string; slug?: string }, data: SiteData) {
  if (meta.kind !== 'post' || !meta.slug) return undefined;
  const post = getPost(data, meta.slug);
  const body = post && getArticleBody(post.id);
  return body ? { [post!.id]: body } : undefined;
}

export { resolveRoute, listSitemapEntries, buildLlmsTxt, buildLlmsFullTxt, configFromEnv };
export { pageKeyFor } from './lib/routePages.ts';

/** Renders a public route to HTML; waits for all content (no loading states in the output). */
export function render(url: string, data: SiteData, cfg: SiteConfig) {
  setServerConfig(cfg);
  const meta = resolveRoute(url, data, cfg);
  return new Promise<{ html: string; head: string; analytics: string; meta: typeof meta }>((resolve, reject) => {
    let html = '';
    let failed = false;
    // React can report "all ready" more than once when lazy pages resolve; pipe only the first time.
    let piped = false;
    const { pipe } = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={url}>
          <App data={data} />
        </StaticRouter>
      </StrictMode>,
      {
        onAllReady() {
          if (failed || piped) return;
          piped = true;
          const sink = new Writable({
            write(chunk, _enc, cb) { html += chunk.toString(); cb(); },
            final(cb) {
              resolve({ html, head: renderHead(meta, cfg), analytics: renderAnalytics(cfg), meta });
              cb();
            },
          });
          pipe(sink);
        },
        onShellError(err) { failed = true; reject(err); },
        onError(err) { console.error('[ssr]', err); },
      },
    );
  });
}
