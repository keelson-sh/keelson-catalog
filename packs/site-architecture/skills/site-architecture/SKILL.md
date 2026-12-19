---
name: site-architecture
description:
  Plans a website's structure, meaning which pages it needs, their hierarchy,
  navigation, URL patterns, internal links, and redirects when it is reorganized
  or moved. Use when planning a new site, restructuring one, or deciding where a
  page belongs.
---

# Site architecture

Plan the pages, hierarchy, navigation, URLs and internal links of a website, so
visitors find what they need and search engines can crawl it.

## Before you plan

Read the project's brief (`docs.brief`) when it exists, for what the business
does, who visits and what the site is for. Then settle, asking only what the
brief and the request leave open:

- **Goals:** the site's top three jobs, such as sign-ups, search traffic,
  education or support.
- **Current state:** a new site or a restructure. For a restructure: what is
  broken (visitors cannot find things, weak search results), and which existing
  URLs must be kept or redirected.
- **Platform:** what the site is built on, and whether a change is on the table.
  For choosing a platform, adding a section to an existing site, or a migration,
  read [platforms-and-migration.md](platforms-and-migration.md).
- **Site type:** product marketing, content, shop, documentation, a mix, or a
  small local business.
- **Content:** how many pages exist or are planned, the five most important ones
  (by traffic, conversions or business value), and planned sections.

When the site's code is in this repository, read its routes and existing pages
before proposing a structure.

## Starting points by site type

| Site type               | Typical depth | Key sections                         | URL pattern                         |
| ----------------------- | ------------- | ------------------------------------ | ----------------------------------- |
| Product marketing       | 2 to 3 levels | Home, features, pricing, blog, docs  | `/features/name`, `/blog/slug`      |
| Content                 | 2 to 3 levels | Home, blog, categories, about        | `/blog/slug`, `/blog/category/slug` |
| Shop                    | 3 to 4 levels | Home, categories, products, cart     | `/shop/category/product`            |
| Documentation           | 3 to 4 levels | Home, guides, API reference          | `/docs/section/page`                |
| Product and content     | 3 to 4 levels | Home, product, blog, resources, docs | `/product/feature`, `/blog/slug`    |
| Small or local business | 1 to 2 levels | Home, services, about, contact       | `/services/name`                    |

Full hierarchies with navigation for each type are in
[site-types.md](site-types.md).

## Hierarchy

Important pages are within three clicks of the homepage. If key pages sit four
or more levels deep, something is wrong.

Go as flat as the navigation allows. Two levels suit small sites, three most
product and content sites, four or more large shops and docs, at the risk of
burying pages. When a menu would hold 20 or more items, add a level.

| Level | What it is       | Example                            |
| ----- | ---------------- | ---------------------------------- |
| L0    | Homepage         | `/`                                |
| L1    | Primary sections | `/features`, `/blog`, `/pricing`   |
| L2    | Section pages    | `/features/reports`, `/blog/guide` |
| L3+   | Detail pages     | `/docs/api/authentication`         |

Draw the hierarchy as a text tree with the URL at each node:

```
Homepage (/)
├── Features (/features)
│   ├── Reports (/features/reports)
│   └── Integrations (/features/integrations)
├── Pricing (/pricing)
├── Blog (/blog)
│   └── [Category] (/blog/category/slug)
├── About (/about)
└── Contact (/contact)
```

Use a text tree for quick drafts and simple structures, and a Mermaid diagram
for presentations, navigation zones and link patterns (see
[diagrams.md](diagrams.md)).

## Navigation

| Type             | Purpose                                  | Placement             |
| ---------------- | ---------------------------------------- | --------------------- |
| Header           | Primary navigation, always visible       | Top of every page     |
| Dropdown         | Sub-pages under a header item            | Opens from the header |
| Footer           | Secondary links, legal, company          | Bottom of every page  |
| Sidebar          | Navigation within a section (docs, blog) | Beside the content    |
| Breadcrumbs      | Where the page sits in the hierarchy     | Below the header      |
| Contextual links | Related content, next steps              | In the page content   |

- **Header:** four to seven items, ordered by priority; the logo links home; the
  call-to-action button sits at the far end. A mega menu has at most three or
  four columns.
- **Footer:** links grouped in columns, such as product, resources, company and
  legal.
- **Breadcrumbs** mirror the URL path, and every segment but the current page is
  a link: `/features/reports` is Home > Features > Reports.
- **Links in navigation** are plain HTML links that crawlers can follow, not
  built only by client-side scripts. Header links carry the most weight.

Patterns for headers, footers, sidebars, breadcrumbs, mobile navigation and the
mistakes to avoid are in [navigation.md](navigation.md).

## URLs

1. Readable: `/features/reports`, not `/f/a123`.
2. Hyphens, not underscores.
3. The path reflects the hierarchy.
4. One trailing-slash policy, enforced.
5. Lowercase; `/About` redirects to `/about`.
6. Short but descriptive: `/blog/landing-page-conversions`, not
   `/blog/how-to-improve-landing-page-conversion-rates`.

| Page type     | Pattern                                       |
| ------------- | --------------------------------------------- |
| Feature       | `/features/{name}`                            |
| Blog post     | `/blog/{slug}`                                |
| Blog category | `/blog/category/{slug}`                       |
| Case study    | `/customers/{slug}`                           |
| Documentation | `/docs/{section}/{page}`                      |
| Legal         | `/privacy`, `/terms`                          |
| Landing page  | `/{slug}` or `/lp/{slug}`                     |
| Comparison    | `/compare/{competitor}` or `/vs/{competitor}` |
| Integration   | `/integrations/{name}`                        |
| Template      | `/templates/{slug}`                           |

Avoid:

- dates in blog URLs (`/blog/2024/01/15/post-title`);
- nesting five levels deep;
- IDs and query parameters for content (`/product/12345`, `/blog?id=123`);
- mixed parents for one kind of page (`/features/reports` beside
  `/product/automation`);
- changing a URL without a 301 redirect from the old one. A missing redirect
  loses the old URL's links and breaks bookmarks.

## Internal links

| Type          | Purpose                                  | Example                                             |
| ------------- | ---------------------------------------- | --------------------------------------------------- |
| Navigational  | Move between sections                    | Header, footer, sidebar                             |
| Contextual    | Related content inside the text          | "See how reports work", linking `/features/reports` |
| Hub and spoke | Tie a topic cluster to its main page     | Articles linking to a guide                         |
| Cross-section | Join related pages in different sections | A feature page linking to a case study              |

- No orphan pages: every page has at least one internal link to it.
- Descriptive anchor text, not "click here".
- Roughly five to ten internal links per 1,000 words.
- The most important pages get the most links.
- Breadcrumbs on every page, and related-content links at the end of articles.

For content-heavy sites, build hubs: a hub page links to all its spokes, each
spoke links back to the hub, and spokes link to each other where relevant.

```
Hub: /blog/search-guide
├── Spoke: /blog/keyword-research
├── Spoke: /blog/on-page
└── Spoke: /blog/link-building
```

## Deliverables

1. **Page hierarchy:** the full text tree with URLs.
2. **Visual sitemap:** a Mermaid `graph TD` with subgraphs for navigation zones
   where they help.
3. **URL map:** a table of page, URL, parent, navigation location and priority.
4. **Navigation spec:** header items in order with the call to action, footer
   columns, sidebars if any, breadcrumb notes.
5. **Internal linking plan:** hubs and their spokes, cross-section links, orphan
   pages (for a restructure), and recommended links for each key page.
6. **Redirect map,** for a restructure or migration: every old URL to its
   closest new one.

If the SEO audit skill (`seo-audit`) is installed, use
[it](../seo-audit/SKILL.md) for XML sitemaps, indexing and other technical
checks, and to check the site after a restructure or migration.
