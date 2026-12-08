// Runtime configuration. On the server it is built from environment variables;
// in the browser the server injects it as window.__CONFIG__ so no rebuild is needed.
import { isSet } from './business.ts';

export interface SiteConfig {
  siteUrl: string;
  whatsappNumber: string; // digits only, international format, e.g. 2011...
  phoneNumber: string; // used for tel: links and JSON-LD telephone
  ga4Id: string;
  clarityId: string;
}

// The WhatsApp number already used across the site before this change.
const LEGACY_WHATSAPP = '201117087647';

export function configFromEnv(env: Record<string, string | undefined>): SiteConfig {
  const digits = (v?: string) => (v || '').replace(/[^\d]/g, '');
  const whatsapp = isSet(env.WHATSAPP_NUMBER) ? digits(env.WHATSAPP_NUMBER) : LEGACY_WHATSAPP;
  const phone = isSet(env.PHONE_NUMBER) ? digits(env.PHONE_NUMBER) : whatsapp;
  return {
    siteUrl: (isSet(env.SITE_URL) ? env.SITE_URL! : 'https://webwork-eg.com').replace(/\/$/, ''),
    whatsappNumber: whatsapp,
    phoneNumber: phone,
    ga4Id: isSet(env.GA4_ID) ? env.GA4_ID!.trim() : '',
    clarityId: isSet(env.CLARITY_ID) ? env.CLARITY_ID!.trim() : '',
  };
}

declare global {
  interface Window {
    __CONFIG__?: SiteConfig;
  }
}

let serverConfig: SiteConfig | null = null;
export function setServerConfig(c: SiteConfig) {
  serverConfig = c;
}

export function getConfig(): SiteConfig {
  if (typeof window !== 'undefined' && window.__CONFIG__) return window.__CONFIG__;
  return serverConfig || configFromEnv({});
}

export function whatsappLink(message?: string) {
  const { whatsappNumber } = getConfig();
  return `https://wa.me/${whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export function telLink() {
  return `tel:+${getConfig().phoneNumber}`;
}
