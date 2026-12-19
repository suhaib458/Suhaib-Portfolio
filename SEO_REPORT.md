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

**Performance evidence:** the static English homepage contains 182,726 HTML characters (before 174,791, due to two new project cards and indexable links). Font preloads dropped to two. Compressed image savings are measured from file bytes, not whole-page traffic. The production English homepage was then measured in PageSpeed Insights (see release addendum). Targets: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at 75th percentile. INP requires interaction/field data. Review GSC field metrics as traffic accumulates and repeat lab tests for the Arabic homepage and project routes.

## 4. Search Console, Bing and analytics

The existing Google domain property is accessible and already reports an indexed homepage; the new sitemap is submitted and successfully read. Manual indexing requests were attempted but Search Console returned a temporary request error. The precise results are in the release addendum below. Indexing requests are not guarantees of inclusion or ranking.

Bing Webmaster Tools opened to its public sign-in page rather than an authenticated dashboard; no new account or IndexNow key was created without approval. If the existing account is available, import the verified Google property or submit the canonical sitemap there. The site uses crawlable HTML and standards-based structured data rather than AI-specific ranking tricks. No crawler-blocking rules were added for public content.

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

## 7. Production release addendum — 19 December 2026

- Implementation committed to GitHub main as [3e41dc3](https://github.com/suhaib458/Suhaib-Portfolio/commit/3e41dc3d6dde3e2c2ae3080fe8975f13ad64c558).
- GitHub Actions **Portfolio quality and SEO** [run 50530831453](https://github.com/suhaib458/Suhaib-Portfolio/actions/runs/50530831453) completed successfully.
- Vercel production deployment reached READY for the implementation commit. Live `https://www.suhaib.app/`, `/ar`, `/projects/murattab`, `/ar/projects/datamind`, `/sitemap.xml`, and `/robots.txt` returned HTTP 200; the sitemap contained 22 URLs; canonical and actual English/Arabic HTML were verified. The original Vercel alias preserved the Arabic project path in a 308 redirect. No backup domain modification.
- Google Search Console accepted `https://www.suhaib.app/sitemap.xml`. The sitemap subsequently showed **Success**, last read 19 Dec 2026, **22 discovered pages** and 0 videos. Discovery is not indexing.
- The English homepage remains indexed. Inspection of `/ar` showed **Discovered — currently not indexed**. Both the homepage reindex and the Arabic home indexing request were attempted once; Google displayed “problem submitting your indexing request; try again later”. No repeated request loop. Let Google process the successful sitemap; try the affected URLs again later if appropriate.

### Actual PageSpeed Insights production measurement

[Official PageSpeed report](https://pagespeed.web.dev/analysis/https-www-suhaib-app/gy10b7qubf70gaofi41hc4?form_factor=desktop) — report created 19 December 2026, 22:40 Jordan time; Lighthouse 13.8.0, initial load of www homepage.

| Metric | Mobile | Desktop |
|---|---:|---:|
| Performance | 100/100 | 100/100 |
| SEO | 100/100 | 100/100 |
| Best practices | 100/100 | 100/100 |
| Accessibility | 94/100 | 94/100 |
| FCP | 1.052 s | 0.291 s |
| LCP | 1.052 s | 0.291 s |
| Total blocking time | 10 ms | 6 ms |
| CLS | 0.01 | 0 |
| Speed Index | 1.576 s | 0.720 s |
| INP / actual field CWV | No data | No data |

These are one lab run, not a guaranteed visitor experience, ranking or 75th-percentile field assessment. The existing muted text colors and footer text are flagged for contrast; the palette was preserved to honor the existing visual identity. Increase text contrast in a future accessibility pass if approved. No pre-change Lighthouse run is available, so the score uplift cannot be quantified. Other localized and project routes were validated for indexability; they were not independently Lighthouse-scored.

The release report-only follow-up does not change executable site code.

## 8. Owner-directed content update — 19 December 2026

The owner temporarily withdrew two case studies. The current sitemap now lists **18 canonical routes (eight projects and the two homepages)**, rather than the historical 22 URLs documented above. Withdrawn routes in both languages return HTTP 404 and are no longer internally linked. Previous Search Console counts describe the earlier release and may take time to refresh.

The supplied, unmodified public CV PDF is now downloadable from the contact area alongside the conversation CTA and from the existing hero CTA. The file responds with an attachment header and a noindex directive; this does not restrict public downloads.
