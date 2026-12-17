---
slug_en: bilingual-website-design
primary_keyword: bilingual website design
secondary_keywords:
  - Arabic English website
  - multilingual website SEO
  - RTL website design
  - hreflang
search_intent: commercial
meta_title: "Bilingual Website Design: Arabic and English Done Right"
meta_description: "How to build a bilingual Arabic and English website: URL structure, hreflang, RTL layout, writing each language separately, and SEO."
og_title: "A bilingual website is two websites that share one design system"
og_description: "Structure, RTL design, hreflang and content: getting Arabic and English right."
breadcrumb: Bilingual website design
target_service_page: /services/web-design
cover: /blog/covers/bilingual-website-en.webp
image_alt: "Two mirrored browser windows, one right-to-left and one left-to-right, linked by a language switch toggle"
image_title: Bilingual website design
image_caption: Arabic is not English flipped; it needs its own layout decisions.
schema: Article, BreadcrumbList, FAQPage
external_sources:
  - https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
  - https://developers.google.com/search/docs/specialty/international/localized-versions
  - https://www.w3.org/WAI/standards-guidelines/wcag/
published: 2026-12-17
word_count: 1043
---

# Bilingual Website Design: Getting Arabic and English Right

Most companies in Egypt and the Gulf need to speak to two audiences: Arabic-speaking customers and English-speaking partners, investors, expatriates or export buyers. A bilingual website should serve both well. Too often, one language gets all the attention and the other is a machine translation squeezed into a layout that was never designed for it. This guide covers the decisions that make a bilingual site work for people and for search engines.

## Quick answer

A good bilingual website gives each language its own URL (for example `/ar/` and `/` or `/en/`), links equivalent pages with hreflang annotations, and lets visitors switch language without losing their place. Arabic pages need a true right-to-left layout, Arabic-appropriate fonts and spacing, not a mirrored copy. Content should be written or properly adapted for each audience rather than translated word for word, and each language needs its own keyword research, titles and meta descriptions.

## How should you structure the URLs?

| Option | Example | Notes |
|---|---|---|
| Subdirectories | example.com/ar/… and example.com/… | Simple, shares domain strength; most common choice |
| Subdomains | ar.example.com | Works, but more to manage |
| Separate domains | example.eg and example.com | For truly separate country businesses |
| Same URL, language by cookie | example.com (switches content) | Avoid: search engines may only see one language |

Google recommends using different URLs for different language versions rather than relying on cookies or browser settings to change content ([Google Search Central](https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites)). Subdirectories are usually the easiest to run.

## What is hreflang and do you need it?

Hreflang tells Google which pages are language versions of each other, so it can show the Arabic page to Arabic searchers and the English page to English searchers ([localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions)). Rules that prevent most problems:

- Each page lists itself and its alternate(s).
- Links must be reciprocal: if the English page points to the Arabic one, the Arabic page must point back.
- Only link true equivalents. If an Arabic article has no English version, don't point it at an unrelated English page.
- Use correct codes, such as `ar` and `en`, or `ar-EG` if you target a region specifically.

## What changes in an RTL Arabic layout?

- **Direction:** navigation, text alignment, breadcrumbs, and step indicators run right to left.
- **Icons:** directional icons such as arrows and "next" chevrons flip; logos, media play buttons and clocks usually don't.
- **Typography:** choose an Arabic typeface designed for screens; Arabic often needs a larger size and more line height than Latin text.
- **Mixed content:** numbers, phone numbers, product codes and English brand names inside Arabic sentences need testing for correct ordering.
- **Forms:** labels, error messages and placeholder text aligned correctly; phone fields usually stay left-to-right.
- **Tables and charts:** column order and axis direction need deliberate decisions.

Design both directions from the start in your design system. Retrofitting RTL later is slower and costlier. Readable contrast and clear error messages matter in both languages ([WCAG](https://www.w3.org/WAI/standards-guidelines/wcag/)).

## Translate or write separately?

| Content type | Approach |
|---|---|
| Legal pages, specs, policies | Accurate professional translation, reviewed |
| Service pages | Adapt: same facts, phrasing and examples for each audience |
| Blog and marketing content | Often better written separately, by topic and keyword for each language |
| UI text (buttons, errors) | Short, natural phrasing in each language, not literal |

Machine translation can help with drafts, but every page needs a native-level review. Awkward Arabic on a premium brand's site damages trust quickly. See our notes on [Arabic SEO](/blog/arabic-seo) for how Arabic search behaviour differs.

## How should SEO work in two languages?

- **Separate keyword research:** Arabic searchers may use dialect, transliterated English or English product names.
- **Unique titles and meta descriptions** per language.
- **Localised slugs:** Arabic slugs are fine; keep them short and readable.
- **Internal links stay in-language:** an Arabic page should mostly link to Arabic pages.
- **Separate structured data** in each language version.
- **One sitemap listing both**, with alternates where they exist.

## Common bilingual website mistakes

- Language switcher that always goes to the homepage instead of the equivalent page.
- English page titles on Arabic pages (or the reverse).
- Arabic pages using a mirrored English layout with broken icons and alignment.
- One language left months out of date.
- Hreflang pointing to pages that aren't equivalents.
- Fonts that render Arabic poorly on Android phones.

## How Webwork builds bilingual websites

Webwork is a Cairo-based digital agency specializing in web design, e-commerce, SEO, paid ads and mobile app development.

Our own site runs in Arabic and English, and we build client sites the same way: separate URLs per language, a design system that handles RTL and LTR from day one, a language switcher that keeps visitors on the equivalent page, and keyword research and copy for each audience. For an example of a client site built for multilingual audiences, see [Saudisoft Localization](/portfolio/saudisoft-localization).

## FAQ

### Should Arabic or English be the default language?
Choose the language most of your customers use. Many Egyptian consumer brands default to Arabic; B2B exporters often default to English.

### Can I launch in one language and add the second later?
Yes, if the structure supports it from the start (URL pattern, RTL-ready design, CMS fields for both languages).

### Do I need hreflang if my pages are in different languages?
It's strongly recommended when you have equivalent pages, because it helps Google show the right language version.

### Does a bilingual website double the cost?
Not double, but it adds work: RTL design, content in two languages, and testing. Shared design and code keep it well below two separate sites.

### Is machine translation acceptable?
As a draft only. Every page should be reviewed by a fluent editor before publishing.

### Should every blog post exist in both languages?
No. Publish where there's real demand in each language. Standalone articles are fine as long as hreflang only links true equivalents.

## Plan your bilingual website

Tell us your audiences in each language and which pages matter most. We'll suggest a structure and send a written quote.

- **WhatsApp:** [Ask about a bilingual website]([WHATSAPP_LINK]?text=Hello, I need an Arabic and English website)
- **Service pages:** [Web design](/services/web-design) · [SEO services](/services/seo-optimization)
- **Email:** info@webwork-eg.com

**Read next:** [Marketing in Egypt for international brands](/blog/marketing-in-egypt-international-brands) · [Website accessibility](/blog/website-accessibility) · [Website redesign without losing SEO](/blog/website-redesign-without-losing-seo)
