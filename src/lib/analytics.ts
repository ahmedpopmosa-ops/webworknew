// Conversion event tracking for GA4 and Microsoft Clarity.
// Clicks on WhatsApp and tel: links are tracked with one delegated listener, so every
// link on every page is covered without wiring each button.

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    clarity?: (...args: any[]) => void;
  }
}

export function track(event: 'whatsapp_click' | 'phone_click' | 'form_submit', params: Record<string, string> = {}) {
  if (typeof window === 'undefined') return;
  const payload = { page_path: window.location.pathname, ...params };
  try { window.gtag?.('event', event, payload); } catch { /* ignore */ }
  try {
    window.clarity?.('event', event);
    for (const [k, v] of Object.entries(payload)) window.clarity?.('set', k, v);
  } catch { /* ignore */ }
}

let installed = false;
export function installClickTracking() {
  if (installed || typeof document === 'undefined') return;
  installed = true;
  document.addEventListener(
    'click',
    e => {
      const a = (e.target as HTMLElement | null)?.closest?.('a');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track('whatsapp_click');
      else if (href.startsWith('tel:')) track('phone_click');
    },
    { capture: true },
  );
}
