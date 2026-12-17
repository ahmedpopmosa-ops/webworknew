---
slug_en: meta-conversions-api
primary_keyword: Meta Conversions API
secondary_keywords:
  - Conversions API setup
  - Meta Pixel and CAPI
  - event deduplication
  - Conversions API for CRM
search_intent: informational
meta_title: "Meta Conversions API: What It Is and How to Set It Up"
meta_description: "Meta Conversions API explained: why it matters alongside the Pixel, setup options, deduplication, and sending CRM lead outcomes."
og_title: "When the Pixel misses sales, the Conversions API fills the gap"
og_description: "How server-side events improve Meta ad measurement and optimisation."
breadcrumb: Meta Conversions API
target_service_page: /services/media-buying
cover: /blog/covers/meta-conversions-api-en.webp
image_alt: "Browser pixel icon and a server rack both sending event arrows to an ads platform, merging into one verified conversion"
image_title: Meta Conversions API
image_caption: Pixel and server events together, deduplicated, give the most complete picture.
schema: Article, BreadcrumbList, FAQPage
external_sources:
  - https://www.facebook.com/business/help/2041148702652965
  - https://developers.facebook.com/docs/marketing-api/conversions-api
  - https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events
published: 2026-12-17
word_count: 1018
---

# Meta Conversions API: What It Is and How to Set It Up

If you run Facebook and Instagram ads to a website, you probably rely on the Meta Pixel to tell the ad system who bought or submitted a form. But browser-based tracking misses events: ad blockers, browser privacy features, slow pages and users closing the tab before the pixel fires. When Meta sees fewer conversions than really happened, it reports worse results and optimises on incomplete data. The Conversions API is Meta's way to close that gap.

## Quick answer

The Meta Conversions API (CAPI) sends conversion events from your server, website platform or CRM directly to Meta, instead of only from the visitor's browser. Meta recommends using it together with the Pixel ([Meta Business Help](https://www.facebook.com/business/help/2041148702652965)). Both send the same events with a shared event ID so Meta can deduplicate them. Setup options include partner integrations (Shopify, WooCommerce plugins), the Conversions API Gateway, Google Tag Manager server-side, or a direct developer integration. It can also send offline outcomes, such as a lead becoming a customer in your CRM.

## Why is the Pixel alone not enough?

| Problem | Effect |
|---|---|
| Ad blockers and privacy features | Some browser events never reach Meta |
| Users leave before the pixel loads | Missed purchases or leads |
| Conversions happen offline | Sale closes on WhatsApp or in-store; the pixel never sees it |
| Long sales cycles | The valuable event (contract) happens weeks after the click |

Fewer recorded conversions means higher reported cost per result and weaker optimisation. That's especially relevant in [retargeting](/ar/blog/حملات-اعادة-الاستهداف) and lead generation campaigns.

## How does the Conversions API work?

1. A visitor performs an action (purchase, lead, add to cart).
2. Your server or platform sends an event to Meta with event name, time, value, and customer information parameters that are **hashed** before sending (such as email or phone).
3. The Pixel sends the same event from the browser.
4. Both carry the same `event_id`, so Meta counts it once ([developer docs](https://developers.facebook.com/docs/marketing-api/conversions-api)).

## What are the setup options?

| Option | Best for | Effort |
|---|---|---|
| Platform integration (Shopify, WooCommerce and others) | Stores on supported platforms | Low |
| Conversions API Gateway | Businesses wanting a managed setup without custom code | Low to medium |
| Server-side Google Tag Manager | Teams already using GTM | Medium |
| Direct API integration | Custom websites, CRMs, apps | Higher, needs a developer |

Start with your platform's native integration if one exists, then check event quality in Events Manager.

## What is deduplication and why does it matter?

If the Pixel and server both send a purchase without a shared ID, Meta may count two purchases. Deduplication uses `event_name` plus `event_id` to merge them ([Meta for Developers](https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events)). Check in Events Manager that deduplication is working; inflated conversions are as misleading as missing ones.

## Can you send CRM and WhatsApp outcomes?

Yes, and this is where CAPI gets powerful for lead-based businesses in Egypt. Example for real estate or B2B:

1. Someone submits a lead form from an ad.
2. Sales qualifies them in the CRM, or the conversation happens on WhatsApp.
3. When the lead becomes "qualified" or "customer", your CRM sends that event to Meta through the Conversions API.
4. Meta can optimise for people more likely to become qualified leads, not just people who fill forms.

See [real estate marketing](/ar/blog/التسويق-العقاري-الالكتروني) (Arabic) and [B2B lead generation](/blog/b2b-lead-generation) for how this fits into the funnel.

## How do you check event quality?

In Events Manager:

- **Event match quality:** how well customer information helps Meta match events to accounts. Sending more of the allowed hashed parameters (email, phone, external ID) usually improves it.
- **Deduplication:** confirm browser and server events are merged.
- **Event volume:** compare with your actual orders or leads.
- **Diagnostics:** fix warnings about missing parameters or delays.

## What about privacy?

- Hash customer information before sending, as Meta's documentation requires.
- Send only what you're permitted to under your privacy policy and applicable law.
- Respect consent choices where required.
- Update your privacy policy to explain advertising measurement.

## Common mistakes

- Sending server events without event IDs, causing double counting.
- Different event names in Pixel and server (`Purchase` vs `purchase_complete`).
- Missing value and currency on purchase events.
- Testing in production without the Test Events tool.
- Setting it up once and never checking diagnostics again.

## How Webwork sets up Conversions API

Webwork is a Cairo-based digital agency specializing in web design, e-commerce, SEO, paid ads and mobile app development.

For stores, we connect the platform's Conversions API integration and verify deduplication and event match quality. For lead-based businesses, we connect forms and CRM stages so Meta learns which leads turn into customers. Combined with [GA4 setup](/blog/ga4-setup-guide) and [Google Ads conversion tracking](/blog/google-ads-conversion-tracking), this gives you consistent measurement across channels.

## FAQ

### Does the Conversions API replace the Pixel?
No. Meta recommends using both together, with deduplication.

### Is the Conversions API free?
Meta doesn't charge for the API itself. Costs come from the setup work or any server or gateway hosting you use.

### Will CAPI lower my cost per result?
It can improve measurement and optimisation, which often helps performance, but results depend on your offer, creative and targeting too.

### Do I need a developer?
Not if your platform has a native integration or you use the Gateway. Custom sites and CRM integrations usually need one.

### Can I send WhatsApp sales to Meta?
Yes, if you record them in a system that can send events, such as a CRM, with the information needed for matching.

### How do I know it's working?
Use the Test Events tool, then compare event counts in Events Manager with your real orders or leads.

## Improve your Meta tracking

Tell us your website platform and how leads or sales are recorded, and we'll recommend the right Conversions API setup.

- **WhatsApp:** [Ask about Conversions API]([WHATSAPP_LINK]?text=Hello, I need help setting up Meta Conversions API)
- **Service pages:** [Media buying](/services/media-buying) · [Digital marketing](/services/digital-marketing)
- **Email:** info@webwork-eg.com

**Read next:** [Why Facebook ads don't convert](/blog/why-facebook-ads-dont-convert) · [Facebook ads cost in Egypt](/blog/facebook-ads-cost-egypt) · [GA4 setup guide](/blog/ga4-setup-guide)
