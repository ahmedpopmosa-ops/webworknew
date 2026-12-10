# Campaign 2: publishing checklist

## Important: this site is not WordPress

webwork-eg.com is a custom React site with server rendering, not WordPress, so Rank Math doesn't apply. What Rank Math would do is already handled in code:

| Rank Math feature | Where it lives on webwork-eg.com |
|---|---|
| SEO title and meta description | `meta_title` / `meta_description` in each article's front matter → server-rendered `<title>` and meta tags (`src/lib/seo.ts`) |
| Canonical URL | Set automatically to the article's own URL |
| Open Graph / Twitter cards | Generated from the title, description and cover image |
| Schema (Article, BreadcrumbList, FAQPage) | Generated automatically per article; FAQPage comes from the `## FAQ` / `## الأسئلة الشائعة` section |
| XML sitemap | Every article is added to the sitemap automatically |
| hreflang | Each campaign-2 article declares only its own language (they're not translations of each other) |
| Image ALT | `image_alt` in front matter → cover `alt` attribute |
| Breadcrumbs | Home › Blog › article, in the article's language |

The Open Graph title and description fields (`og_title`, `og_description`) and the breadcrumb title are recorded in the front matter and the implementation sheet. The site currently reuses the SEO title for Open Graph and the H1 for the breadcrumb. Using the separate fields would need a small code change; this is listed as a follow-up, not done in this PR.

**FAQ rich results:** FAQPage markup is valid and is kept, but since August 2023 Google shows FAQ rich results only for well-known, authoritative government and health sites ([Google Search Central blog](https://developers.google.com/search/blog/2023/08/howto-faq-changes)). The FAQs still help readers and AI answer engines; don't expect FAQ dropdowns in Google results.

## How to publish (this repository)

1. Articles live in `content/articles/batch-11/` and `batch-12/` as Markdown with front matter.
2. Run `node scripts/build-articles.mjs`. This regenerates `src/data/articlesData.ts` and must report no leftover placeholders.
3. Covers are in `public/blog/covers/`. To re-render them, run `node scripts/build-covers.mjs`.
4. To refresh the sheet, run `node scripts/build-campaign-sheet.mjs`, which rebuilds `implementation-sheet.csv`.
5. Run `npm run build`, then merge the pull request. The site deploys from `main`.
6. To publish on the calendar instead of all at once, keep later articles out of the batch folders until their week. Links between campaign articles will 404 until both ends are live.

## Per-article checks before going live

- [ ] Opens at its URL (`/ar/blog/<slug>` or `/blog/<slug>`) with status 200
- [ ] One H1; H2/H3 in logical order; "Quick answer / الإجابة المختصرة" section present
- [ ] SEO title and meta description unique (see the lengths in the implementation sheet)
- [ ] Cover image loads, with the correct ALT text
- [ ] Every internal link opens a live page (no 404)
- [ ] External links open the official source
- [ ] WhatsApp CTA opens WhatsApp with the pre-filled message
- [ ] No placeholder text visible ([ ], ___ , SOURCE NEEDED)
- [ ] Arabic articles render right-to-left; tables readable on mobile
- [ ] View source: Article, BreadcrumbList and FAQPage JSON-LD present

## After publishing

- [ ] Search Console: inspect 3 to 5 of the new URLs and request indexing for the most important ones
- [ ] Confirm the sitemap includes the new URLs
- [ ] After 2 to 4 weeks: check impressions and queries per article in Search Console, and fill in the Search volume column in the sheet from Google Keyword Planner
- [ ] Add links to the new articles from the matching service pages where natural
- [ ] Replace illustrated covers with photographic ones later if you want; prompts are in the sheet

## If you also publish these on a WordPress site (Rank Math)

- [ ] Paste the article body as blocks; H1 = post title, and don't add a second H1 in the body
- [ ] Rank Math: Focus Keyword = primary keyword; SEO Title and Description from the sheet; aim for green on title and description
- [ ] Permalink = slug from the sheet
- [ ] Featured image = cover file; set ALT, Title and Caption from the sheet
- [ ] Rank Math Schema: Article; add an FAQ block for the FAQ section; Breadcrumbs enabled in theme
- [ ] Social tab: Facebook/Twitter title and description from the OG columns
- [ ] Categories: one per service; tags: the secondary keywords
- [ ] Internal links: keep the service-page links; change campaign-article links to the WordPress URLs
