# Platforms and migration

Where the site is built, how new pages join an existing site, and how to move
platforms without losing search traffic.

The structure (pages, hierarchy, URLs, internal links) comes first and does not
depend on the platform. Choose the platform that can carry the structure, not
the other way round.

## Choosing where to build

Ask these before naming any product. The answers usually narrow the field to two
or three kinds of platform.

1. **Who edits the site after launch?** A designer, a marketer who never touches
   code, an engineer, or an agent.
2. **What must the site do?** Marketing pages, a blog or resource library, pages
   generated from data, a shop, signed-in product screens. Shops and apps
   usually live elsewhere and are linked or proxied.
3. **How many pages, from what data?** A few dozen hand-built pages suit almost
   anything. Thousands of templated pages need a CMS or database whose item
   limits match.
4. **What must connect?** CRM, forms, analytics, scheduling, ad pixels, the
   product's sign-in.
5. **How much lock-in is acceptable?** Can the code and content be exported and
   hosted elsewhere?
6. **What does it cost at the real size?** Per-site, per-seat, per-item and
   usage pricing diverge as a site grows. Price the plan needed in a year.

## Kinds of platform

Check current plans, limits and export options before recommending a product.

| Kind                                | Good fit                                                                | Watch out for                                                             |
| ----------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Visual builder with a CMS           | Marketing sites owned by designers or marketers, fine visual control    | CMS item limits per plan; shop and translation features often cost extra  |
| Open-source CMS                     | Content-heavy sites, full ownership, a team that knows the CMS          | Plugin sprawl, security updates, speed that depends on hosting and theme  |
| All-in-one templated builder        | Small businesses wanting hosting, shop and booking in one place         | Little control over code and structure; hard to move away from            |
| Landing-page tool                   | Campaign pages for paid traffic, often with A/B tests                   | Pages usually live on a subdomain, apart from the main site               |
| Agent-operated site platform        | Teams that want an agent to build and keep improving marketing pages    | Young products; hosting tied to the vendor; check export and code access  |
| App generator from prompts          | Prototypes, product screens, interactive tools                          | Built for apps; CMS, search basics and editing by non-engineers need work |
| Hand-coded site on a framework      | Full control and portability, engineer-owned sites close to the product | Every change needs an engineer unless a headless CMS is added             |
| Headless CMS with a coded front end | Large content teams with engineering support, several front ends        | Two systems to run; new page types depend on engineers                    |

There is rarely one right answer. Recommend two or three that fit the answers
above, say what would tip the choice, and keep the current platform in the
running. If the current site works and the problem is content or structure,
moving platforms usually costs more than it fixes.

## Adding pages to an existing site

Often the job is a new section (a blog, landing pages, a resource library) on a
site that already exists. Search engines state no ranking preference between
subfolders and subdomains, but a subfolder keeps the section inside the main
site's structure, sitemap and internal links with less work.

| Approach                    | How it works                                                 | Effect on search                                                                    | When                                                               |
| --------------------------- | ------------------------------------------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Same platform               | Build the section in the existing CMS                        | Shares the domain's authority and internal links                                    | The platform can handle the page type and volume                   |
| Subfolder via reverse proxy | Serve `example.com/blog` from another system through a proxy | Like same-platform pages, when fully rendered, canonical to the main domain, linked | Another tool suits the section better                              |
| Subdomain                   | `blog.example.com` on another system                         | Needs its own internal links and sitemap; links between the two matter more         | Campaign pages, paid-traffic pages kept out of the index, no proxy |
| Separate domain             | A new domain                                                 | Starts from zero                                                                    | Rarely: a truly separate brand                                     |

**Reverse proxy checklist:**

- The proxied pages name the main domain in their canonicals, sitemap and social
  preview URLs, not the origin's.
- Asset paths (CSS, scripts, images, fonts) are routed too.
- The origin host is not indexed on its own: protect it by hostname (a password,
  an IP allowlist, or an `X-Robots-Tag: noindex` header set only on the origin
  host). Then confirm the production responses carry no `noindex`, because an
  origin-wide `noindex` can pass through the proxy and remove the production
  pages. A robots rule alone does not prevent indexing.
- Analytics and consent run on both systems, set up for one domain.
- Test on a staging host before switching production routing.

## Migrating without losing traffic

A platform migration is a search event. Most losses come from changed URLs
without redirects, lost metadata and broken internal links, not from the new
platform.

**Before:**

1. Crawl the current site and save every URL with its title, meta description,
   canonical, main heading and status code.
2. From the webmaster reports and analytics, list the pages that matter: top
   pages by clicks, impressions, conversions and links from other sites. They
   get the most care.
3. Keep URLs where possible. The safest migration changes the platform and
   nothing else.
4. Check what the import carries. Many imports move content but not routes,
   metadata, redirects or structured data; plan to rebuild what is missing.
5. Build the redirect map: one 301 from each old URL to its closest new
   equivalent. Never redirect everything to the homepage.

**At launch:**

- Deploy the redirects with the switch.
- Submit the new sitemap, and keep the old one available briefly so crawlers see
  the redirects.
- Spot-check the top pages: content, title, meta description, canonical,
  structured data, status 200.
- Confirm analytics, conversion tracking and forms work.

**After:**

- Watch the webmaster reports for 404s and coverage drops daily for two weeks,
  then weekly, and add missing redirects as they appear.
- Compare traffic per page with the same period before. A dip for a few weeks
  can be normal; a lasting drop on specific pages usually means a missing
  redirect or lost content.
- Update internal links to the new URLs instead of relying on redirects.
