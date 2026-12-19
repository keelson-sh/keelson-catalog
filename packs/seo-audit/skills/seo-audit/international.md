# International checks

For a site that serves several languages or regions. A mistake here can keep
whole locales out of the index or weigh down the quality of the whole site.
Check each search engine's current documentation on localized versions when a
finding depends on it.

## Hreflang

Hreflang can be placed three equivalent ways: `<link>` elements in the `<head>`,
HTTP `Link` headers, or `<xhtml:link>` entries in the XML sitemap. When more
than one is used, they must agree; a language-region pair that points to
different URLs in two places is dropped. With ten or more locales, prefer the
sitemap: it adds no page weight.

**Check for:**

- A self-reference on every page: each page lists itself in its set.
- Return links: if A points to B, B points back to A, or the pair is ignored.
- Valid codes: an ISO 639-1 language, optionally with an ISO 3166-1 alpha-2
  region, such as `en` or `en-GB`. `en-UK` is invalid, and a region alone is not
  allowed.
- `x-default` for visitors whose language or region matches no variant. It is
  recommended, not required: report its absence as a suggestion, not as invalid
  hreflang. If used, include it in the full set on every variant.
- Every target returns 200, is indexable, and is its own canonical.
- No language-region code pointing at two different URLs.

Report the affected URLs and pairs. One broken pair does not invalidate the
others.

**At scale:** `<xhtml:link>` entries do not count toward a sitemap's 50,000-URL
limit, but its 50 MB size limit then binds; plan 2,000 to 5,000 URLs per file
with full hreflang. Hreflang is most worth having on pages that get traffic in
the wrong language. Some engines treat hreflang as a weak signal and rely on
`<html lang>`, the `content-language` meta tag and the domain instead, so set
those too.

## Canonicals across locales

- Each locale page is its own canonical (`/ar/page` points to `/ar/page`).
  Translations are distinct pages, even when they describe the same product.
- Never point a canonical across languages (French to English): it removes the
  other locale from the index.
- Equivalent pages in the same language for different regions may share one
  preferred canonical, with consistent hreflang.
- The canonical URL must be in the hreflang set; hreflang on a page that is
  canonicalized elsewhere is ignored. When the two conflict, the canonical wins.
- Protocol and host are the same in canonicals, hreflang and sitemaps.
- Each paginated page in each locale is its own canonical; page 2 never points
  to page 1.

Common mistakes: every locale canonical to English, a canonical missing from the
hreflang set, mismatched protocols, a CMS that points deep pages' canonicals at
the homepage.

## Sitemaps

- The `xmlns:xhtml` namespace on `<urlset>`, and each `<url>` lists every
  locale, itself included. Some frameworks' sitemap helpers leave out the
  self-reference; add it explicitly.
- All URLs absolute.
- The sitemap index submitted in the webmaster reports and named in the robots
  rules.
- Split sitemaps by content type, not by locale: split by locale, every file
  must reference every other.

## Locale URLs

- Subfolders (`/en/`, `/ar/`) are recommended; subdomains or country domains are
  acceptable; a parameter (`?lang=en`) is not.
- Every locale has a prefix, so each language has its own URLs. A framework
  setting that hides the locale from the URL breaks this.
- The root URL is the `x-default` and redirects or serves the default locale.
- No content chosen by IP address or the `Accept-Language` header: crawlers
  mostly come from one country and send no language preference, so they see one
  version only.
- One trailing-slash and letter-case form across paths, canonicals, hreflang and
  sitemaps, with 301 redirects from the other forms.

## Content across locales

- Main content is fully translated: title, description, headings and body, not
  only the interface. Engines detect language from visible content, and pages
  with only the interface translated are clustered as duplicates.
- Machine translation is not spam in itself, but translations produced at scale
  without value can be treated as scaled content abuse.
- Thin locale pages weigh on the whole site's quality. Do not hide them with
  `noindex` or a cross-language canonical; do not create locale pages that
  cannot be made useful.
- Local signals where they apply: currency, phone format, addresses.
- Hreflang only for locales with real content and real search demand.
- Broken hreflang targets (404s, redirects) waste crawl budget and break the
  set.
