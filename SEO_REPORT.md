# Suhaib Abuafifeh portfolio — SEO implementation report

**Date:** 19 December 2026 · **Scope:** primary production project, `https://www.suhaib.app` only. `backup.suhaib.app` was not modified.

## 1. Verified baseline

See [SEO_BASELINE.md](SEO_BASELINE.md) for the pre-change technical audit. The pre-change production build was green. Google Search Console was inspected directly using the existing domain property:

| Metric | Before implementation |
|---|---|
| Homepage index status | Indexed; URL is on Google |
| Last crawl | 17 December 2026, 06:10:31, as shown in GSC |
| Crawler | Googlebot smartphone; crawl and index permitted; successful fetch |
| Google-selected canonical | Inspected www homepage; no user-declared canonical recorded on the earlier crawl |
| Submitted sitemaps | 0 |
| Search performance | 3 impressions, 0 clicks, 0% CTR, average position 10; available dates 16–17 Dec |
| Indexed-pages report | Still processing |
| Core Web Vitals field data | No data, mobile or desktop |
| HTTPS report | 1 HTTPS URL, 0 non-HTTPS |

The three impressions are for the canonical homepage. Query-level data is unavailable; this is not evidence of ranking for a particular keyword.

## 2. Implementation

| Area | Change |
|---|---|
| Canonical and domains | Existing www canonical retained; two Vercel aliases redirect permanently while preserving paths. Existing apex redirect retained. |
| International SEO | Static English `/` and Arabic `/ar` pages, true SSR HTML lang/dir, reciprocal en/ar/x-default links and crawlable switch. The existing language curtain starts before navigation and completes on the destination. URL now determines the language (not local storage). |
| Projects | Ten bilingual case studies with independent routes, semantic H1 and H2 headings, roles, status, problem, solution, technology, future plans and approved external links. The existing dialog stays available; project titles and dialogs link to full studies. DataMind is explicitly early development, with no published metrics or demo. |
| On-page SEO | Distinct native metadata, descriptions, social previews, titles, canonicals, OG locale, Twitter large card; removed obsolete keyword meta. Natural name variants, university and Jordan in visible copy; no keyword stuffing. |
| Structured data | Stable Person and WebSite entities; ProfilePage on each home, WebPage + BreadcrumbList + CreativeWork on project pages; SoftwareApplication for Murattab. No fabricated ratings, pricing, awards or dates. JSON-LD is generated per route. |
| Discovery | Dynamic sitemap lists all 22 canonical URLs with alternate languages; robots allows public content and excludes the contact API. No invented lastmod or alternate host URLs. |
| Images | Existing portrait, all 19 credentials and project artwork retained; actual image dimensions, lazy credential thumbnails, local 1200×630 share card, intrinsic image dimensions and descriptive alternatives. New compressed badge previews preserve originals. |
| Performance | 13 heavier badge previews reduced from 1,588,058 bytes to 308,540 bytes (81% savings on those files, not whole-page transfer). Font preloads reduced 11 → 2, retaining existing font families. Batched name-particle drawing with the same paths and pointer effect. |
| Accessibility / UI | RTL and LTR layouts retained; accessible language anchor, real project links, keyboard dialog focus trapping, breadcrumb navigation, same palette, typography, portrait reveal, projects, services, credentials, Resend form and contact details. |
| CI | GitHub Actions workflow for npm ci, lint, build, TypeScript and tests. SEO suite checks all 22 routes, language, canonical/hreflang, metadata, schema, sitemap/robots, heading and alt, home discovery, internal paths and anchors, asset responses, 404 and Vercel alias redirects. |

### Indexable URLs

| English | Arabic |
|---|---|
| / | /ar |
| /projects/murattab | /ar/projects/murattab |
| /projects/finx | /ar/projects/finx |
| /projects/finx-marketing | /ar/projects/finx-marketing |
| /projects/athar | /ar/projects/athar |
| /projects/mb-barber-shop | /ar/projects/mb-barber-shop |
| /projects/ranosh-casting | /ar/projects/ranosh-casting |
| /projects/mohammad-joudeh | /ar/projects/mohammad-joudeh |
| /projects/haneen-baccouch | /ar/projects/haneen-baccouch |
| /projects/datamind | /ar/projects/datamind |
| /projects/personal-portfolio | /ar/projects/personal-portfolio |

## 3. Verification

Local production build: passed. ESLint: 0 errors and warnings. TypeScript: passed. Automated tests: 5 passed (4 contact tests with a mocked Resend provider, 1 comprehensive SEO suite checking 22 routes and 29 local media URLs). No actual email test sent. Browser: desktop viewport 1265px client width and mobile 375px client width (390px viewport with scrollbar), no horizontal overflow on both home translations and both Murattab detail translations. Verified English→Arabic URL/RTL switch, portrait reveal controls, case-study dialog and Escape, mobile navigation, Operating Systems filter and zero captured console errors in these checks.

The external project URLs were retained as previously approved; not all could be fetched by the current environment, so their third-party availability was not re-certified. The sitemap and local assets were tested; this is not a full Google rich-result validator or a full accessibility certification.

**Performance evidence:** the static English homepage contains 182,726 HTML characters (before 174,791, due to two new project cards and indexable links). Font preloads dropped to two. Compressed image savings are measured from file bytes, not an invented Lighthouse score. The GSC Core Web Vitals report has no data; independent Lighthouse/PageSpeed mobile and desktop LCP/INP/CLS scores remain unverified. Targets: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at 75th percentile. INP requires interaction/field data. Run [PageSpeed Insights](https://pagespeed.web.dev/) for both home languages and an example case study after release, and review GSC field metrics as traffic accumulates.

## 4. Search Console, Bing and analytics

The existing Google domain property is accessible and already reports an indexed homepage. Sitemap submission and reindex request are recorded after production verification in the release addendum below. Indexing requests are not guarantees of inclusion or ranking.

Bing Webmaster Tools has not been verified; no new account or IndexNow key was created without approval. If the existing account is available, import the verified Google property or submit the canonical sitemap there. The site uses crawlable HTML and standards-based structured data rather than AI-specific ranking tricks. No crawler-blocking rules were added for public content.

Vercel Web Analytics was disabled before work. Custom events require a paid plan on Hobby; no paid analytics or billing changes were made. Google Search Console is a free, existing search-impression/click source. If a free privacy-reviewed analytics solution is chosen, measure page views, project visits, case-study opens, outbound project clicks, language switches, credential clicks and successful (not attempted) contact submissions. Do not send email addresses, phone numbers, contact messages, names, or query strings as telemetry. No tracking script or extra database was introduced in this release. Current Vercel pricing: https://vercel.com/docs/analytics/limits-and-pricing and https://vercel.com/docs/speed-insights/limits-and-pricing.

## 5. Sustainable search and backlink strategy

- Use consistent identity (Suhaib Abuafifeh / Suhaib Abu Afifeh / صهيب أبو عفيفه), role, university, and portfolio link across GitHub and LinkedIn, and link official projects back only where editorially appropriate.
- Add meaningful README portfolio/case-study links in public repositories where you are a contributor; request relevant university/team mentions only for actual work, not paid or artificial backlinks. No third-party profiles were changed as part of this release.
- Expand project case studies as evidence becomes public: engineering trade-offs, actual screenshots, testing and real benchmark results. Keep prototypes and plans labeled. Publish project documentation in the applicable languages, with stable URLs.
- Maintain clear, answerable headings, author identity, contextual links, credited assets, and crawlable text so search and AI-based discovery systems can understand the content. No claim of guaranteed inclusion in AI answers.

## 6. 30 / 90 day plan

| Interval | Action and measurement |
|---|---|
| First 7 days | Review sitemap status and indexed-page report; inspect canonical/ar/project samples; resolve actual crawl or indexing errors. Run real PageSpeed mobile and desktop. |
| 30 days | Compare GSC 28-day impressions, clicks, CTR, average position, indexed canonical URLs, queries and landing pages against this small baseline. Review CWV when field data becomes available. Verify approved external links and share useful public case studies. |
| 90 days | Analyze trends by language/project, optimize pages with meaningful impressions but low CTR, add real technical evidence where ready, review backlinks and crawl coverage, and update the report with observed performance. |

No numeric ranking promise, traffic estimate, paid service, invented credentials or change to the backup site.

## 7. Production release addendum

Pending production deployment and Search Console submission when this initial report is committed; live verification will be added separately.
