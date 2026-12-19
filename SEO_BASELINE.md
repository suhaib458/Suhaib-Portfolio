# SEO baseline — 19 December 2026

Recorded before implementation from production HTTP/HTML, repository and hosting inspection.

| Check | Observed baseline |
|---|---|
| Source | `d252b724a74c69ab56d0e57c2e3263d978ac80c7` |
| Canonical host | `https://www.suhaib.app/` returns HTTP 200; apex and the original Vercel alias redirect 308 to www |
| Sitemap | One URL, the homepage; robots permits crawling and excludes `/api/` |
| HTML | 174,791 characters; `lang=en`, `dir=ltr`; 1 H1, 8 H2, 37 H3, 6 H4 |
| Metadata | Title, description, canonical, OG and Twitter present; no hreflang; portrait OG image; meta keywords present |
| Structured data | One WebSite/ProfilePage/Person graph |
| Languages | Arabic is a localStorage-driven client switch, not a crawlable separate URL |
| Projects | Case studies are client dialogs rather than independent indexable routes |
| Images | 29 image tags with alt attributes; 11 font preloads; 7 script sources |
| Production build | Passed, static homepage and not-found plus API and icon routes |
| Public search spot check | Queries for the domain/name returned no results in the available search tool; this is NOT proof of non-indexing in Google |
| Google Search Console | Existing property notification emails found; actual index/coverage and performance dashboards not yet observed |
| Analytics | Vercel Web Analytics not enabled in inspected project metadata |
| Field Core Web Vitals | Not measured; no invented LCP/INP/CLS or Lighthouse score |

The backup domain is outside the change scope. Preserve site identity, existing project content, bilingual UI and contact functionality. No paid services or new account creation.
