// Conversion event tracking for GA4 and Microsoft Clarity.
// Clicks on WhatsApp and tel: links are tracked with one delegated listener, so every
// link on every page is covered without wiring each button.

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
    clarity?: (...args: any[]) => void;
  }
}

export function track(event: 'whatsapp_click' | 'phone_click' | 'form_submit' | 'ai_referral', params: Record<string, string> = {}) {
  if (typeof window === 'undefined') return;
  const payload = { page_path: window.location.pathname, ...params };
  try { window.gtag?.('event', event, payload); } catch { /* ignore */ }
  try {
    window.clarity?.('event', event);
    for (const [k, v] of Object.entries(payload)) window.clarity?.('set', k, v);
  } catch { /* ignore */ }
}

// ---------- Visits from AI assistants (GEO measurement) ----------
// Referrer hosts (and utm_source values) of AI assistants and AI search engines.
// GA4 already records these as referral sessions; the ai_referral event and the Clarity tag make them
// easy to filter. See content/ai-traffic-ga4.md for the matching GA4 channel group.
const AI_SOURCES: [RegExp, string][] = [
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$|^openai\.com$/, 'chatgpt'],
  [/(^|\.)perplexity\.ai$/, 'perplexity'],
  [/(^|\.)gemini\.google\.com$|(^|\.)bard\.google\.com$/, 'gemini'],
  [/(^|\.)claude\.ai$/, 'claude'],
  [/(^|\.)copilot\.microsoft\.com$|^copilot\.cloud\.microsoft$/, 'copilot'],
  [/(^|\.)chat\.deepseek\.com$/, 'deepseek'],
  [/(^|\.)meta\.ai$/, 'meta_ai'],
  [/(^|\.)you\.com$/, 'you'],
  [/(^|\.)grok\.com$/, 'grok'],
  [/(^|\.)chat\.mistral\.ai$/, 'mistral'],
];

/** Name of the AI assistant that sent this visit, from utm_source or the referrer; '' if none. */
export function aiSourceOf(referrer: string, search: string): string {
  const utm = new URLSearchParams(search).get('utm_source') || '';
  let host = '';
  try { host = referrer ? new URL(referrer).hostname.toLowerCase() : ''; } catch { /* ignore */ }
  for (const h of [utm.toLowerCase(), host]) {
    if (!h) continue;
    const hit = AI_SOURCES.find(([re]) => re.test(h));
    if (hit) return hit[1];
  }
  return '';
}

/** Sends one ai_referral event per session when the visit came from an AI assistant. */
export function trackAiReferral() {
  if (typeof window === 'undefined') return;
  const source = aiSourceOf(document.referrer, window.location.search);
  if (!source) return;
  try {
    if (sessionStorage.getItem('ai_referral')) return;
    sessionStorage.setItem('ai_referral', source);
  } catch { /* storage blocked: still send once for this page view */ }
  const landing = window.location.pathname;
  // GA4 and Clarity load after the page is idle, so wait for them (up to ~20 s).
  let tries = 0;
  const send = () => {
    if (window.gtag || window.clarity) {
      track('ai_referral', { ai_source: source, landing_page: landing });
      try { window.clarity?.('set', 'ai_source', source); } catch { /* ignore */ }
    } else if (++tries < 40) setTimeout(send, 500);
  };
  send();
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
