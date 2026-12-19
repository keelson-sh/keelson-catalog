# Technical checks

Crawling, indexing, speed, mobile, security and URL structure. Work through them
in this order.

## Crawling

**Robots rules (`robots.txt`)**

- Nothing important is blocked by mistake.
- It names the sitemap.

**XML sitemap**

- It is reachable. Sample its URLs, at least one per page template, and report
  how many you checked. Record each HTTP status, the final URL of each redirect,
  and every URL that returns 4xx or 5xx. A homepage that returns 200 with
  subpages that return 404 usually means broken rewrite or permalink settings.
- It is submitted in the search engine's webmaster reports.
- It lists only canonical, indexable URLs, and it is kept up to date.

**Structure**

- Important pages are within three clicks of the homepage.
- Every page has at least one internal link to it; no orphan pages.

**Crawl budget** (large sites only)

- URL parameters, faceted navigation and session IDs do not create endless URL
  variants.
- Infinite scroll has a paginated fallback with real links.

## Indexing

**Index status**

- Compare the number of indexed pages with the number expected, from a `site:`
  search and the index coverage report.

**Common causes**

- `noindex` on important pages.
- Canonicals pointing the wrong way.
- Redirect chains and loops.
- Soft 404s: error pages that return 200.
- Duplicate content without canonicals.

**Canonicals**

- Every page has one; unique pages point to themselves.
- HTTP points to HTTPS, and one host form (with or without `www`) and one
  trailing-slash form are used everywhere.

## Speed and Core Web Vitals

**Thresholds for a good page:**

| Metric                                                                        | Good         |
| ----------------------------------------------------------------------------- | ------------ |
| Largest Contentful Paint (LCP) <!-- keelson-ignore product-name: a metric --> | under 2.5 s  |
| Interaction to Next Paint (INP)                                               | under 200 ms |
| Cumulative Layout Shift (CLS)                                                 | under 0.1    |

**Factors:** server response time, image size and format, script execution, CSS
delivery, caching headers, a CDN, font loading.

**Measuring:** prefer field data from real users, from a page speed report or
the webmaster reports. When it is unavailable, run a lab audit in the browser's
developer tools, or its command-line version headless, with the default mobile
settings and a desktop run for comparison. Label the results as lab data and
report the field metrics as not measured.

## Mobile

- Responsive layout, not a separate mobile site.
- Viewport set, no horizontal scrolling, tap targets large enough.
- The same content as on desktop, since the mobile version is the one indexed.

## Security

- HTTPS on every page, a valid certificate, no mixed content, HTTP redirects to
  HTTPS. An HSTS header is a bonus.
- **Back-button hijacking.** From a referring page you control, open the key
  landing pages with typical campaign parameters. Press Back at once, and again
  after normal use. Back must return to the previous page, with no added history
  entries, redirects or unexpected interstitial. Test on desktop and mobile with
  third-party tags active; if it fails, inspect the history and navigation
  handlers. Never click paid ads for this test. Normal route history inside an
  app is not hijacking. Search engines treat trapping the visitor as a malicious
  practice, even when a third-party ad script causes it.

## URL structure

- Readable, descriptive URLs, with the main term in them where it reads
  naturally.
- Lowercase, words joined by hyphens.
- One consistent pattern, and no needless parameters.
