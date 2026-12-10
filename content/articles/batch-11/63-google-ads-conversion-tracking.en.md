---
slug_en: google-ads-conversion-tracking
primary_keyword: Google Ads conversion tracking setup
secondary_keywords:
  - GA4 key events
  - Google tag
  - enhanced conversions
  - track WhatsApp clicks
  - Google Tag Manager
search_intent: informational
meta_title: "Google Ads Conversion Tracking Setup: A Practical Guide"
meta_description: "Set up Google Ads conversion tracking that you can trust: choosing conversions, the Google tag vs GA4 imports, WhatsApp and call tracking, enhanced conversions."
og_title: "Is your Google Ads account counting the right conversions?"
og_description: "How to choose, set up and test conversions so Google Ads bidding optimises for real leads and sales."
breadcrumb: Google Ads conversion tracking
target_service_page: /services/media-buying
cover: /blog/covers/google-ads-conversion-tracking-en.webp
image_alt: "Ad click path flowing through a tag icon into a conversion counter with checkmarks for form, call and WhatsApp"
image_title: Google Ads conversion tracking setup
image_caption: Bidding can only optimise for what you measure.
schema: Article, BreadcrumbList, FAQPage
external_sources:
  - https://support.google.com/google-ads/answer/1722022
  - https://support.google.com/google-ads/answer/9888656
  - https://support.google.com/analytics/answer/13128484
  - https://developers.google.com/tag-platform/tag-manager
published: 2026-12-10
word_count: 1300
---

# Google Ads Conversion Tracking Setup: How to Measure the Leads and Sales Your Ads Bring

Many Google Ads accounts we review share the same problem: the campaigns look busy, but nobody can say which keywords produce customers. Either conversions aren't tracked, or the account counts the wrong things, such as page views or every click on a phone number, including from people who already were clients. Since Google's automated bidding learns from the conversions you report, bad tracking doesn't just blur reporting; it teaches the system to buy the wrong clicks.

## Quick answer

Google Ads conversion tracking records valuable actions people take after clicking your ad, such as form submissions, calls, WhatsApp clicks or purchases. Set it up by choosing one or two primary conversions that reflect real business value, installing the Google tag (directly or through Google Tag Manager), or importing GA4 key events, then testing each conversion before relying on it. Enhanced conversions can improve accuracy.

## What counts as a conversion?

Google describes conversion measurement as tracking what happens after a customer interacts with your ads, whether they purchased a product, signed up or called ([Google Ads Help](https://support.google.com/google-ads/answer/1722022)). The key decision is which actions you mark as **primary**, because those are what bidding optimises for.

| Business type | Good primary conversion | Better as secondary (observation) |
|---|---|---|
| Online store | Purchase with value | Add to cart, begin checkout |
| B2B services | Qualified form submission | Brochure download, pricing page view |
| Clinic or local service | Booking form, call of a minimum length | Directions click |
| WhatsApp-led business | WhatsApp click from the landing page | Time on site |

A useful test: if this action happened 100 times, would your sales team be happy? If not, it shouldn't be primary.

## Google tag or GA4 import: which should you use?

There are two common routes, and accounts often mix them by accident.

| | Google Ads tag (direct) | Import GA4 key events |
|---|---|---|
| How it works | The Google tag sends conversions straight to Google Ads | You mark events as key events in GA4 and import them into Google Ads |
| Strengths | Built for Ads; supports enhanced conversions directly | One place to define events for both Analytics and Ads |
| Watch out for | Needs separate setup from your Analytics events | Depends on GA4 being configured correctly and linked |

Either can work. What matters is choosing one source per conversion action so the same lead isn't counted twice. In GA4, important events are marked as key events ([Analytics Help](https://support.google.com/analytics/answer/13128484)).

## How do you set up conversion tracking step by step?

1. **List your conversions** and decide which are primary and which are secondary.
2. **Install the Google tag** on every page, directly or via [Google Tag Manager](https://developers.google.com/tag-platform/tag-manager). Tag Manager makes later changes easier without editing site code.
3. **Create conversion actions** in Google Ads (or key events in GA4) for each action.
4. **Trigger each conversion on the right event**: a thank-you page after a successful form, a click on a WhatsApp link, a completed purchase.
5. **Pass values** where you can: purchase amounts for stores, or an estimated value per lead type for services.
6. **Test** using Tag Assistant: submit a real test form, click WhatsApp, complete a test order, and confirm the conversion registers.
7. **Set counting rules**: "one" per click for leads, "every" for purchases.

## How do you track WhatsApp clicks and calls?

In Egypt many leads arrive via WhatsApp or phone rather than forms, so ignoring them makes the account look worse than it is.

- **WhatsApp clicks:** fire a conversion when someone clicks a link to `wa.me` or `api.whatsapp.com` on your landing page. This measures intent, not a confirmed conversation, so treat it accordingly and compare with chats actually received.
- **Calls from ads:** use call assets with call reporting where available, and set a minimum call length so misdials don't count.
- **Calls from the website:** track clicks on `tel:` links as a separate conversion.

For a WhatsApp-heavy business, a simple weekly reconciliation helps: conversions reported in Google Ads versus chats received versus deals closed.

## What are enhanced conversions?

Google describes enhanced conversions as a feature that can improve the accuracy of conversion measurement by supplementing existing tags with hashed first-party data, such as an email address from a form, sent in a privacy-safe way ([Google Ads Help](https://support.google.com/google-ads/answer/9888656)). It's worth enabling when your forms or checkout collect email or phone numbers, and your privacy policy covers it.

## Should you import offline conversions?

If your sales happen after the first contact, for example a B2B lead that closes weeks later, importing offline conversions from your CRM tells Google Ads which clicks became revenue. It's a step up in complexity, but for high-value services it's often the difference between optimising for form fills and optimising for clients.

## Why does Google Ads show zero (or too many) conversions?

| Symptom | Common cause |
|---|---|
| Zero conversions | Tag missing on the thank-you page, form doesn't redirect, wrong trigger |
| Conversions far higher than real leads | Page views counted as conversions, duplicate tags, GA4 and tag both counting |
| Conversions suddenly stopped | Site redesign removed the tag or changed the thank-you URL |
| Conversions but no sales | Primary conversion is too shallow (e.g. button click, not submission) |

That third row is common after a redesign; we cover it in [website redesign without losing SEO](/blog/website-redesign-without-losing-seo).

## How does tracking connect to the landing page?

Tracking tells you whether a page converts; the page decides whether it can. If the setup is correct and conversions are still low, look at message match, form length and speed on the landing page itself. See [landing page design](/blog/landing-page-design).

## Common mistakes

- Marking every possible event as primary.
- Counting the same lead from both GA4 and the Google Ads tag.
- Tracking button clicks instead of successful submissions.
- No values, so bidding treats a small lead and a large order equally.
- Never testing after site updates.
- Ignoring WhatsApp and calls, then concluding ads "don't work".

## How Webwork sets up tracking

Webwork is a Cairo-based digital agency specializing in web design, e-commerce, SEO, paid ads and mobile app development.

Before we spend a pound on media, we audit and fix tracking: we define primary and secondary conversions with you, install the Google tag through Tag Manager, track forms, purchases, calls and WhatsApp clicks, enable enhanced conversions where suitable, and test everything. Then we review reported conversions against your real leads in the first weeks. For international brands entering Egypt, we also adapt tracking to local habits such as WhatsApp and cash on delivery; see [marketing in Egypt for international brands](/blog/marketing-in-egypt-international-brands).

## FAQ

### Do I need Google Tag Manager for conversion tracking?
No, but it makes managing multiple tags easier and lets you change tracking without editing site code each time.

### Can I track conversions without a thank-you page?
Yes. You can trigger conversions on form submission events or on clicks, as long as the trigger reliably reflects a successful action.

### How long after setup can I trust the data?
Test immediately with real test actions, then compare reported conversions with actual leads over the first few weeks.

### Should I count every WhatsApp click as a conversion?
It's a reasonable primary conversion for WhatsApp-led businesses, but it measures intent. Compare it with chats received and adjust if numbers diverge.

### Do Smart Bidding strategies need conversion tracking?
Yes. Strategies that optimise for conversions or conversion value rely on accurate conversion data to work well.

### What happens to tracking when I change my website?
Tags and thank-you URLs can break. Re-test every conversion after any redesign or form change.

## Get your tracking checked

Send us your website and tell us how leads reach you (forms, WhatsApp, calls). We'll review your Google Ads and GA4 setup and tell you what's missing.

- **WhatsApp:** [Request a tracking review]([WHATSAPP_LINK]?text=Hello, I want my Google Ads conversion tracking reviewed)
- **Service pages:** [Media buying and Google Ads](/services/media-buying) · [Digital marketing](/services/digital-marketing)
- **Email:** info@webwork-eg.com

**Read next:** [Landing page design](/blog/landing-page-design) · [Marketing in Egypt for international brands](/blog/marketing-in-egypt-international-brands) · [How to measure marketing ROI](/blog/marketing-roi-metrics)
