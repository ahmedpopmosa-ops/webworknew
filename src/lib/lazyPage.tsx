import { lazy, useState, type ComponentType } from 'react';

/**
 * A route page in its own JavaScript chunk.
 * - Server: rendered through React.lazy; the SSR stream waits for it (onAllReady), so the HTML is complete.
 * - Browser, first load: main.tsx calls preload() for the current route before hydrating, so the page
 *   renders synchronously and hydration matches the server HTML without a loading state.
 * - Browser, in-app navigation: the chunk loads on demand behind the layout's <Suspense>.
 */
export function lazyPage(load: () => Promise<{ default: ComponentType<any> }>) {
  let Loaded: ComponentType<any> | null = null;
  const preload = () => load().then(m => { Loaded = m.default; return m; });
  const Lazy = lazy(preload);
  function Page(props: Record<string, unknown>) {
    // Chosen once per mount so the element type never changes under a mounted page.
    const [C] = useState<ComponentType<any>>(() => Loaded ?? Lazy);
    return <C {...props} />;
  }
  Page.preload = preload;
  return Page;
}
