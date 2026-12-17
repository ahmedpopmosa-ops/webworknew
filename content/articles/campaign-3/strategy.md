# WEBWORK campaign 3: SEO, GEO and AEO content strategy (30 articles)

Prepared 2026-12-17. Adds 30 single-language articles (15 Arabic, 15 English, numbered 71–100) to the 70 already in `content/articles/batch-01` to `batch-12`. Each topic was checked against all 70 to avoid keyword cannibalization. Arabic and English articles are separate pieces, not translations.

## Method (and what is NOT claimed)

- **Keyword phrasing:** Google autocomplete, queried with `gl=eg` in Arabic and English on 2026-12-17. Autocomplete shows that people type a phrase; it does not give search volume.
- **No search volume, keyword difficulty or CPC figures** are given anywhere. Those columns in `implementation-sheet.csv` are left blank for Google Keyword Planner or Search Console data.
- **Facts and figures** come only from `content/articles/verified-facts.md` (section "Added for campaign 3"). All 43 external URLs cited in the articles returned HTTP 200 on 2026-12-17.
- **Company facts** used: more than 10 years in web design and digital marketing (confirmed by the owner). Portfolio links point only to projects currently in the portfolio.
- **Internal links** were checked on the running site before publishing (see the PR).

## A. Content strategy table

| # | Lang | Service | Primary keyword | Intent | URL | Target service page |
|---|---|---|---|---|---|---|
| 71 | AR | Web design | تصميم موقع مطعم | Commercial | /ar/blog/تصميم-موقع-مطعم | /ar/تصميم-مواقع-القاهرة |
| 72 | AR | Web design | تصميم موقع تعليمي | Commercial | /ar/blog/تصميم-موقع-تعليمي | /ar/تصميم-مواقع-القاهرة |
| 73 | AR | Web development | افضل استضافة مواقع | Commercial | /ar/blog/اختيار-استضافة-المواقع | /ar/تصميم-مواقع-القاهرة |
| 74 | AR | Web development | حماية الموقع من الاختراق | Informational | /ar/blog/حماية-الموقع-من-الاختراق | /ar/تصميم-مواقع-القاهرة |
| 75 | AR | SEO | كيفية اختيار الكلمات المفتاحية | Informational | /ar/blog/اختيار-الكلمات-المفتاحية | /ar/خدمات-سيو |
| 76 | AR | SEO | الباك لينك | Informational | /ar/blog/ما-هو-الباك-لينك | /ar/خدمات-سيو |
| 77 | AR | Content + SEO | كتابة مقالات سيو | Informational | /ar/blog/كتابة-مقالات-سيو | /ar/services/content-creation |
| 78 | AR | Media buying | اعلانات انستجرام | Commercial | /ar/blog/اعلانات-انستجرام | /ar/ادارة-اعلانات-فيسبوك-جوجل |
| 79 | AR | Media buying | اعلانات يوتيوب | Commercial | /ar/blog/اعلانات-يوتيوب | /ar/ادارة-اعلانات-فيسبوك-جوجل |
| 80 | AR | Media buying (B2B) | اعلانات لينكد ان | Commercial | /ar/blog/اعلانات-لينكد-ان | /ar/services/media-buying |
| 81 | AR | Digital marketing | التسويق العقاري | Commercial | /ar/blog/التسويق-العقاري-الالكتروني | /ar/services/digital-marketing |
| 82 | AR | Marketing strategy | التسويق عبر المؤثرين | Informational | /ar/blog/التسويق-عبر-المؤثرين | /ar/services/marketing-strategy |
| 83 | AR | Mobile apps | تطبيق توصيل طلبات | Commercial | /ar/blog/برمجة-تطبيق-توصيل | /ar/services/mobile-apps |
| 84 | AR | UI/UX | تصميم واجهة المستخدم | Informational | /ar/blog/تصميم-واجهة-المستخدم | /ar/services/mobile-apps |
| 85 | AR | Social media | ادارة صفحات السوشيال ميديا | Commercial | /ar/blog/ادارة-صفحات-السوشيال-ميديا | /ar/services/digital-marketing |
| 86 | EN | Web design | manufacturing website design | Commercial | /blog/manufacturing-website-design | /services/web-design |
| 87 | EN | Web design + SEO | bilingual website design | Commercial | /blog/bilingual-website-design | /services/web-design |
| 88 | EN | Web design | website accessibility | Informational | /blog/website-accessibility | /services/web-design |
| 89 | EN | SEO | schema markup for SEO | Informational | /blog/schema-markup-for-seo | /services/seo-optimization |
| 90 | EN | SEO + content | topic clusters SEO | Informational | /blog/topic-clusters-seo | /services/seo-optimization |
| 91 | EN | SEO | Google Search Console guide | Informational | /blog/google-search-console-guide | /services/seo-optimization |
| 92 | EN | Analytics | GA4 setup guide | Informational | /blog/ga4-setup-guide | /services/digital-marketing |
| 93 | EN | Media buying | Meta Conversions API | Informational | /blog/meta-conversions-api | /services/media-buying |
| 94 | EN | Marketing strategy | B2B lead generation | Commercial | /blog/b2b-lead-generation | /services/marketing-strategy |
| 95 | EN | Mobile apps | app store optimization | Informational | /blog/app-store-optimization | /services/mobile-apps |
| 96 | EN | Mobile apps | PWA vs native app | Commercial | /blog/pwa-vs-native-app | /services/mobile-apps |
| 97 | EN | Branding | logo design process | Informational | /blog/logo-design-process | /services/branding |
| 98 | EN | Motion graphics | explainer video | Commercial | /blog/explainer-video | /services/motion-graphic |
| 99 | EN | Email marketing | how to build an email list | Informational | /blog/build-an-email-list | /services/email-marketing |
| 100 | EN | 360° VR | virtual tour for hotels | Commercial | /blog/hotel-virtual-tour | /services/360-vr |

Secondary keywords, meta data, OG fields, image details and AI photo prompts per article are in `implementation-sheet.csv`.

## B. Cannibalization check against existing articles

| New | Closest existing | Why they don't compete |
|---|---|---|
| 71 restaurant website | 51 clinic website, 07 web design company | Different industry and query |
| 73 hosting | 52 website speed | Speed covers front-end performance; 73 is choosing a host |
| 74 security | 69 website maintenance (EN) | Different language; 74 is security incidents specifically |
| 75 keyword research | 15 what is SEO | 15 explains SEO; 75 is a how-to for one task |
| 76 backlinks | 22 choose SEO company | 76 is link building specifically |
| 77 SEO article writing | 40 website copywriting | 40 is page copy; 77 is blog articles |
| 78 Instagram ads | 28 Facebook ads cost, 33 TikTok ads | Different platform |
| 81 real estate marketing | 08 real estate website design | 08 is the website; 81 is campaigns and lead handling |
| 84 UI/UX | 05 website design mistakes | 84 is the design process for apps and sites |
| 85 social media management | 39 social media content plan, 55 post design | 85 is the service and how to compare offers |
| 88 accessibility | 05 design mistakes | Standard-specific (WCAG) |
| 91 Search Console | 20 technical SEO audit | 91 is a tool guide and monthly routine |
| 92 GA4 | 63 Google Ads conversion tracking | 63 is ads-side tracking; 92 is analytics setup |
| 93 Conversions API | 54 retargeting (AR) | 93 is measurement infrastructure |
| 96 PWA vs native | 43 app vs website, 44 Flutter vs native | Specific comparison not covered |
| 97 logo process | 46 logo cost | 46 is price; 97 is process |
| 98 explainer video | 48 motion graphics in marketing | 98 is one video format end to end |
| 99 email list | 49 email marketing Egypt, 59 abandoned cart | 99 is list growth specifically |
| 100 hotel tour | 50 360 tours, 60 showroom tours (AR) | Hotel/resort use case in English |

## C. Publishing calendar (one Arabic + one English per week)

| Week | Arabic | English |
|---|---|---|
| 1 | 71 restaurant website | 86 manufacturing website |
| 2 | 75 keyword research | 89 schema markup |
| 3 | 78 Instagram ads | 93 Meta Conversions API |
| 4 | 73 hosting | 91 Search Console |
| 5 | 81 real estate marketing | 94 B2B lead generation |
| 6 | 84 UI/UX | 96 PWA vs native |
| 7 | 76 backlinks | 90 topic clusters |
| 8 | 79 YouTube ads | 92 GA4 setup |
| 9 | 72 education website | 88 accessibility |
| 10 | 83 delivery app | 95 app store optimization |
| 11 | 77 SEO article writing | 87 bilingual website |
| 12 | 80 LinkedIn ads | 98 explainer video |
| 13 | 82 influencer marketing | 99 email list |
| 14 | 74 website security | 97 logo process |
| 15 | 85 social media management | 100 hotel virtual tour |

Articles link to each other. If you publish on this calendar instead of all at once, links to articles not yet live will 404 until their week; the publishing steps in `../campaign-2/publishing-checklist.md` apply unchanged.

## D. GEO and AEO structure (every article)

- One H1 with the primary keyword.
- "الإجابة المختصرة / Quick answer" section of about 40–70 words directly under the intro.
- Question-style H2s, tables for comparisons, numbered steps for processes.
- Six FAQs with short answers (FAQPage schema is generated, though Google shows FAQ rich results only for authoritative government and health sites since Aug 2023).
- Article and BreadcrumbList schema generated automatically, with the cover as the OG image.
- A "How Webwork…" section using the standard company sentence, then a CTA with WhatsApp, service-page links, email and "Read next".

## E. Quality notes

- Arabic articles count 740–930 words by whitespace tokens. Arabic attaches prepositions and conjunctions to words, so the same coverage counts fewer tokens than English; English articles count 1,000–1,100.
- Covers are text-free vector illustrations rendered by `scripts/build-covers.mjs`, not AI photos. Photo prompts are in the sheet if you want to regenerate them.
