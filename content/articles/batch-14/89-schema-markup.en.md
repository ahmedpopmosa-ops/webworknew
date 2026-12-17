---
slug_en: schema-markup-for-seo
primary_keyword: schema markup for SEO
secondary_keywords:
  - structured data
  - schema markup for website
  - LocalBusiness schema
  - schema markup for AI search
search_intent: informational
meta_title: "Schema Markup for SEO: What to Add and What to Skip"
meta_description: "Schema markup for business websites: which structured data types matter, JSON-LD examples, rich results, testing and common mistakes."
og_title: "Schema markup tells search engines what your page is about"
og_description: "The structured data types that matter for business sites, and how to implement them correctly."
breadcrumb: Schema markup for SEO
target_service_page: /services/seo-optimization
cover: /blog/covers/schema-markup-en.webp
image_alt: "Code panel with curly-brace JSON blocks connected to a search result card showing stars, breadcrumbs and a business pin"
image_title: Schema markup for SEO
image_caption: Structured data must describe what's actually visible on the page.
schema: Article, BreadcrumbList, FAQPage
external_sources:
  - https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
  - https://developers.google.com/search/docs/appearance/structured-data/local-business
  - https://developers.google.com/search/blog/2023/08/howto-faq-changes
published: 2026-12-17
word_count: 987
---

# Schema Markup for SEO: What to Add, What to Skip, and How to Test It

Search engines can read your page, but they still have to guess what parts of it mean. Is "10:00–22:00" your opening hours? Is "4.8" a rating, a version number or a price? Schema markup, also called structured data, removes the guesswork by describing the page in a standard vocabulary. It won't rescue weak content, but on a good page it can make your results clearer and eligible for enhanced displays.

## Quick answer

Schema markup is code, usually in JSON-LD format, that describes a page's content using the Schema.org vocabulary, such as an organisation, a local business, a product, an article or breadcrumbs. Google uses it to understand pages and to make them eligible for rich results ([Google Search Central](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)). For most business websites, the priorities are Organization or LocalBusiness, BreadcrumbList, Article for blog posts, and Product for e-commerce. Markup must match visible content, and eligibility doesn't guarantee a rich result.

## Why does schema markup matter?

- **Understanding:** it clarifies entities such as your business name, address, products and authors.
- **Rich results:** eligible pages may show extras such as breadcrumbs, product price and availability, or review stars where allowed.
- **Consistency for AI and answer engines:** clear, structured facts about your business support accurate summaries. Structured data isn't a shortcut to being cited by AI tools, but consistent facts across your site help. See [what is GEO](/blog/what-is-geo).

## Which schema types should a business website use?

| Page | Schema type | Key properties |
|---|---|---|
| Home / About | Organization | name, url, logo, sameAs (social profiles), contactPoint |
| Contact / branch pages | LocalBusiness (or a subtype) | name, address, telephone, openingHours, geo |
| Blog posts | Article / BlogPosting | headline, author, datePublished, image |
| All inner pages | BreadcrumbList | the path from home to the page |
| Product pages | Product with Offer | name, image, price, priceCurrency, availability |
| Service pages | Service (optional) | name, provider, areaServed |
| Events | Event | name, startDate, location |

Google documents which properties are required and recommended for each supported type, for example for [LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business).

## What does JSON-LD look like?

A simplified LocalBusiness example:

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Example Company",
  "url": "https://example.com",
  "telephone": "+20-000-000-0000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Street name and number",
    "addressLocality": "Cairo",
    "addressCountry": "EG"
  },
  "openingHours": "Su-Th 09:00-17:00"
}
```

JSON-LD sits in a script tag and doesn't change how the page looks, which makes it easier to maintain than inline markup. Replace every value with your real details; never publish placeholder data.

## What about FAQ markup?

FAQPage markup is still valid Schema.org, but since August 2023 Google shows FAQ rich results only for well-known, authoritative government and health websites ([Google Search Central](https://developers.google.com/search/blog/2023/08/howto-faq-changes)). For other sites, FAQ sections remain useful for readers and for answer engines; just don't expect FAQ dropdowns in Google results.

## What are the rules you must not break?

- **Mark up only what's visible.** Don't add ratings, prices or FAQs that aren't on the page.
- **Don't mark up fake or self-written reviews** as third-party reviews.
- **Keep data current.** Prices, availability and opening hours must match reality.
- **Use the most specific type** that fits (for example, Dentist or Restaurant instead of generic LocalBusiness when relevant).
- **One business, consistent details:** name, address and phone should match your Google Business Profile.

Misleading structured data can make a page ineligible for rich results.

## How do you test schema markup?

1. **Rich Results Test (Google):** checks eligibility for Google's rich result types.
2. **Schema Markup Validator (schema.org):** checks general Schema.org validity.
3. **Search Console enhancement reports:** show errors and warnings across your site after Google crawls it.

Test templates, not just one page: a product template error affects every product.

## Common mistakes

- Plugins adding duplicate or conflicting schema (two Organization blocks with different names).
- Product markup on category pages listing many products.
- Review stars marked up from testimonials the business wrote itself.
- Breadcrumb markup that doesn't match the visible breadcrumb.
- Arabic pages with English-only structured data values.

## How Webwork implements structured data

Webwork is a Cairo-based digital agency specializing in web design, e-commerce, SEO, paid ads and mobile app development.

On the sites we build, structured data is generated from the same content your team edits, so it stays in sync: Organization and LocalBusiness from company settings, Article and BreadcrumbList on every post, Product on store pages. For existing sites, we audit current markup, remove duplicates and fix errors as part of a [technical SEO audit](/blog/technical-seo-audit). Our own blog articles, including this one, publish Article, BreadcrumbList and FAQPage markup automatically.

## FAQ

### Does schema markup improve rankings directly?
Google treats structured data mainly as a way to understand content and enable rich results, not as a direct ranking boost. Better understanding and richer results can still improve clicks.

### Do I need a developer to add schema?
On WordPress, SEO plugins handle common types. Custom types or custom sites usually need a developer to add markup to templates.

### Which format should I use?
JSON-LD. Google recommends it where possible, and it's easier to maintain.

### Can schema markup get my business into AI answers?
It helps clarify facts about your business, but being cited depends mostly on having helpful, consistent and trustworthy content.

### Should Arabic pages have their own structured data?
Yes. Use Arabic values on Arabic pages and English values on English pages.

### How long until rich results appear?
After Google recrawls the pages, and only if they're eligible. Rich results are never guaranteed.

## Get your structured data right

Send us your website and we'll check your current structured data and list errors and missing opportunities.

- **WhatsApp:** [Ask for a schema review]([WHATSAPP_LINK]?text=Hello, I would like a structured data review of my website)
- **Service page:** [SEO services](/services/seo-optimization)
- **Email:** info@webwork-eg.com

**Read next:** [Topic clusters for SEO](/blog/topic-clusters-seo) · [Google Search Console guide](/blog/google-search-console-guide) · [llms.txt file](/blog/llms-txt)
