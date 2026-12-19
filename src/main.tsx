import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App, { preloadPageFor } from './App.tsx';
import { EMPTY_SITE_DATA } from './lib/siteData.tsx';
import { installClickTracking, trackAiReferral } from './lib/analytics.ts';
import { registerArticleBodies } from './lib/articleBodies.ts';
import './index.css';

const container = document.getElementById('root')!;
const data = window.__INITIAL_DATA__ || EMPTY_SITE_DATA;
registerArticleBodies(data.articleBodies);

const app = (
  <StrictMode>
    <BrowserRouter>
      <App data={data} />
    </BrowserRouter>
  </StrictMode>
);

// Public pages arrive server-rendered: load the current page's chunk, then hydrate.
// Admin pages arrive as an empty shell.
if (container.hasChildNodes()) {
  preloadPageFor(location.pathname).catch(() => undefined).then(() => hydrateRoot(container, app));
} else {
  createRoot(container).render(app);
}

installClickTracking();
trackAiReferral();
