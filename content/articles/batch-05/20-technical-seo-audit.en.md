---
slug_ar: فحص-السيو-التقني
slug_en: technical-seo-audit
primary_keyword: technical SEO audit checklist
secondary_keywords:
  - check website on Google
  - Google Search Console for beginners
  - Core Web Vitals thresholds
  - website indexing problems
  - robots.txt check
  - XML sitemap check
search_intent: informational
meta_title: "Run a Technical SEO Check on Your Site in 15 Minutes"
meta_description: "Check your site's technical SEO in 15 minutes: indexing in Search Console, Core Web Vitals, robots.txt, sitemap and titles. Ask us for a full review."
target_service_page: /services/seo-optimization
word_count: 1337
---

# Run a Technical SEO Check on Your Website in 15 Minutes

**You can check the most important technical SEO problems yourself in 15 minutes with free tools: confirm in Google Search Console that key pages are indexed, test mobile speed in PageSpeed Insights against the Core Web Vitals thresholds, review robots.txt and your sitemap, make sure each page has a unique title and description, and confirm the site runs on https.**

## Key points

- If a page isn't indexed, it won't appear on Google however good it is.
- Good Core Web Vitals: LCP within 2.5 seconds, INP of 200 ms or less, CLS of 0.1 or less.
- The most common catastrophic mistake: accidentally blocking search engines in robots.txt or with noindex.
- Duplicate titles and descriptions make your pages compete with each other.
- A quick check finds big problems; deeper issues need a specialist review.

## What you need before you start

- A Google Search Console account connected to your site. If you don't have one, that's step one; you'll need to verify ownership.
- A desktop browser and your phone.
- A list of your 5 most important pages: the homepage and top service or category pages.

## Minutes 1–4: are your pages indexed?

1. Open Search Console and go to the **Pages** report under Indexing.
2. Note how many pages are indexed and not indexed, and the reasons.
3. Use **URL Inspection** on each of your five key pages. Is each one indexed?
4. Search Google for a service page name plus your company name and confirm it appears.

| Status in Search Console | Meaning | What to do |
|---|---|---|
| Indexed | Good | Nothing |
| Crawled – currently not indexed | Google read it but found it not useful enough or duplicated | Improve content or link to it internally |
| Discovered – currently not indexed | Google knows the URL but hasn't visited | Wait, and strengthen internal links |
| Excluded by noindex tag | The page asks Google not to index it | Remove the tag if the page matters |
| Blocked by robots.txt | Crawling is blocked | Edit the file |
| Alternate page with proper canonical | Google treats another page as the original | Confirm that's intended |
| Not found (404) | The URL doesn't exist | Fix links or add a 301 redirect |

Remember Google says "Crawling can take anywhere from a few days to a few weeks" ([Google Search Central](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl)), so very new pages may need time.

## Minutes 5–7: is your site fast on mobile?

Open [PageSpeed Insights](https://pagespeed.web.dev/) and enter your homepage, then a service page. Focus on the mobile result and on real-user data where it appears.

| Metric | What it measures | Good threshold |
|---|---|---|
| LCP | When the largest element appears | Within 2.5 seconds |
| INP | How quickly the page responds to taps and input | 200 ms or less |
| CLS | Whether elements shift while loading | 0.1 or less |

Source: [web.dev](https://web.dev/articles/vitals). In Search Console, the **Core Web Vitals** report shows which pages need work.

The most common causes of slowness: huge uncompressed images, a slider at the top, a heavy theme, too many plugins, many fonts and weak hosting.

## Minutes 8–9: are you blocking Google by mistake?

1. Open `yoursite.com/robots.txt` in the browser.
2. Look for `Disallow: /` under `User-agent: *`. That blocks the whole site and is often left over from development.
3. Check the file points to your sitemap with a `Sitemap:` line.
4. In WordPress: Settings → Reading, make sure "Discourage search engines from indexing this site" is unticked.
5. View the source of an important page and search for `noindex`. If it's on a page you want to rank, that's a problem.

## Minutes 10–11: the sitemap

1. Open `yoursite.com/sitemap.xml` (or the URL listed in robots.txt).
2. Does it include your important pages? Does it include pages that shouldn't appear, like test pages?
3. In Search Console under **Sitemaps**, confirm it's submitted and shows "Success".
4. If your site has two languages, confirm both Arabic and English pages are included.

## Minutes 12–13: titles and descriptions

1. Search Google for `site:yoursite.com` and browse the results.
2. Does each page have a distinct title describing its content, or are they all "Home | Company Name"?
3. Are descriptions useful, or random cut-off text?
4. Open a service page: does it have one clear H1?

Duplicate titles leave Google unsure which page to show for which search. Give each important page a title of about 60 characters and a description of about 155 that mentions the service, area and a reason to click.

## Minutes 14–15: security, mobile and links

- **https:** open your site with `http://` and confirm it redirects to `https://`, and that www and non-www resolve to one version.
- **Mobile:** open the site on your phone. Is text readable without zooming? Are buttons easy to tap? Is the WhatsApp button visible?
- **Broken links:** in the Pages report, review 404s that internal links point to.
- **Arabic version:** do Arabic URLs work? If you have two languages, do hreflang tags link them?

## The full checklist

| Item | Tool | Red flag |
|---|---|---|
| Key pages indexed | Search Console – URL Inspection | A service page "not indexed" |
| Mobile speed | PageSpeed Insights | LCP over 2.5 s |
| Layout stability | PageSpeed Insights | CLS over 0.1 |
| robots.txt | Browser | Disallow: / |
| noindex | View source | Present on a key page |
| Sitemap | Search Console | Not submitted or has errors |
| Titles | site: search | Repeated titles |
| https | Browser | Site loads on http |
| Mobile | Your phone | Small text, cramped buttons |
| 404 errors | Search Console | Important pages erroring |

## When do you need a specialist audit?

A quick check catches the big problems. You need a deeper review when your site has hundreds of pages, renders content only in the browser with JavaScript, recently moved domain or redesigned and lost traffic, has lots of duplicate content, or has two languages linked incorrectly. If the issues are more about content and design than technical setup, see [10 website design mistakes](/blog/website-design-mistakes).

## How Webwork does it

Webwork is a Cairo-based digital agency specializing in web design, e-commerce, SEO, paid ads and mobile app development.

Our technical audit starts with these same items, then goes deeper: a full site crawl, duplicate content, structured data, language linking and how content is rendered for search engines. You get a fix list ranked by impact, which we implement or hand to your developers.

One example of our work is [Verdanza](/portfolio/verdanza). [REAL CLIENT RESULT]

## FAQ

### Do I need technical skills for this check?

Not for the check itself; all the tools are free with clear interfaces. You only need access to Search Console. Fixing some issues, like speed or noindex tags in a theme, may need a developer or someone who knows your site's admin panel well.

### My PageSpeed score is low. Does that mean Google won't show me?

Not necessarily. Speed and page experience are among many factors, and helpful, relevant content matters more. But severe slowness hurts visitors and makes them leave before seeing your content. Focus on the three Core Web Vitals and real-user data more than the overall score.

### How often should I run this check?

Monthly is enough for most business sites, plus after any major change such as a redesign, hosting move or new language. Search Console also emails alerts when new issues appear, so make sure your email is registered and monitored.

### An important page is "Crawled – currently not indexed". What should I do?

Google probably sees the page as weak or too similar to others. Improve it with real information about the service, add links to it from other pages on your site, and make sure it isn't a duplicate. Then request indexing in URL Inspection and wait.

### Is technical SEO enough to rank?

No. Technical SEO removes barriers so your pages can be read and indexed, but ranking also depends on helpful content, reputation and competition. Treat it as the foundation. The full picture is in [what is SEO](/blog/what-is-seo).

## Get a specialist technical audit

Send us your website, and we'll send the main technical issues we find, in priority order.

- **WhatsApp:** [Request a technical audit]([WHATSAPP_LINK]?text=Hello, I'd like a technical SEO audit for my website)
- **Service page:** [SEO services](/services/seo-optimization)
- **Email:** info@webwork-eg.com

**Read next:** [What is SEO?](/blog/what-is-seo) · [How long SEO takes](/blog/how-long-does-seo-take) · [Company website checklist](/blog/company-website-checklist) · [Arabic SEO](/blog/arabic-seo)

---

## JSON-LD

> Article and BreadcrumbList are generated by the site automatically. Reference only.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Run a Technical SEO Check on Your Website in 15 Minutes",
      "inLanguage": "en",
      "author": { "@type": "Organization", "name": "Webwork Team" },
      "publisher": { "@type": "Organization", "name": "Webwork", "logo": { "@type": "ImageObject", "url": "https://webwork-eg.com/logo.png" } },
      "datePublished": "[PUBLISH_DATE]",
      "dateModified": "[PUBLISH_DATE]",
      "mainEntityOfPage": "https://webwork-eg.com/blog/technical-seo-audit",
      "citation": ["https://web.dev/articles/vitals", "https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl"]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        { "@type": "Question", "name": "Do I need technical skills for this check?", "acceptedAnswer": { "@type": "Answer", "text": "Not for the check; some fixes may need a developer." } },
        { "@type": "Question", "name": "My PageSpeed score is low. Does that mean Google won't show me?", "acceptedAnswer": { "@type": "Answer", "text": "Not necessarily; speed is one factor among many, but severe slowness hurts visitors." } },
        { "@type": "Question", "name": "How often should I run this check?", "acceptedAnswer": { "@type": "Answer", "text": "Monthly, and after any major site change." } },
        { "@type": "Question", "name": "An important page is Crawled – currently not indexed. What should I do?", "acceptedAnswer": { "@type": "Answer", "text": "Improve content, add internal links, avoid duplication, then request indexing." } },
        { "@type": "Question", "name": "Is technical SEO enough to rank?", "acceptedAnswer": { "@type": "Answer", "text": "No; it's the foundation, and ranking also depends on content and reputation." } }
      ]
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://webwork-eg.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://webwork-eg.com/blog" },
        { "@type": "ListItem", "position": 3, "name": "Technical SEO Check" }
      ]
    }
  ]
}
```

## Image brief

1. **Cover:** a screenshot of the Search Console Pages report showing indexed vs not indexed (our own site or with client permission).
   - alt: "Page indexing report in Google Search Console"
2. **In-article:** a mobile PageSpeed Insights result highlighting LCP, INP and CLS.
   - alt: "Core Web Vitals in a PageSpeed Insights result"
