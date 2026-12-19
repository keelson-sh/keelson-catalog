# Hierarchies by site type

Starting hierarchies with their navigation. Adapt them to the brief: drop
sections the site does not need, and add none it has no content for.

## Product marketing site

```
Homepage (/)
├── Features (/features)
│   └── [Feature] (/features/feature-slug)
├── Pricing (/pricing)
├── Customers (/customers)
│   └── [Case study] (/customers/customer-slug)
├── Resources (/resources)
│   ├── Blog (/blog)
│   │   └── [Post] (/blog/post-slug)
│   ├── Templates (/resources/templates)
│   └── Guides (/resources/guides)
├── Integrations (/integrations)
│   └── [Integration] (/integrations/name)
├── Docs (/docs)
│   ├── Getting started (/docs/getting-started)
│   └── API reference (/docs/api)
├── Compare (/compare)
│   └── [Competitor] (/compare/competitor-slug)
├── About (/about)
│   └── Careers (/about/careers)
├── Contact (/contact)
├── Privacy (/privacy)
└── Terms (/terms)
```

- **Header:** Features, Pricing, Customers, Resources, Integrations, Docs, and
  the call to action.
- **Footer:** product (features, pricing, integrations, changelog, security),
  resources (blog, templates, guides, case studies), company (about, careers,
  contact, press), legal (privacy, terms).
- Pricing and the homepage are critical; comparison pages sit in the footer but
  matter for search.

## Content site

```
Homepage (/)
├── Blog (/blog)
│   ├── [Category] (/blog/category/topic-slug)
│   └── [Post] (/blog/post-slug)
├── Newsletter (/newsletter)
├── Resources (/resources)
│   ├── Guides (/resources/guides)
│   └── Tools (/resources/tools)
├── About (/about)
├── Contact (/contact)
├── Privacy (/privacy)
└── Terms (/terms)
```

- **Header:** Blog, Resources, About, Contact, and Subscribe as the call to
  action.
- **Blog sidebar:** categories, popular posts, newsletter sign-up.

## Shop

```
Homepage (/)
├── Shop (/shop)
│   └── [Category] (/shop/category)
│       ├── [Subcategory] (/shop/category/subcategory)
│       │   └── [Product] (/shop/category/subcategory/product-slug)
│       └── [Product] (/shop/category/product-slug)
├── Collections (/collections)
│   └── [Collection] (/collections/collection-slug)
├── Sale (/sale)
├── Blog (/blog)
├── About (/about)
├── Help (/help)
│   ├── FAQ (/help/faq)
│   ├── Shipping (/help/shipping)
│   └── Returns (/help/returns)
├── Contact (/contact)
├── Cart (/cart)
├── Account (/account)
├── Privacy (/privacy)
└── Terms (/terms)
```

- **Header:** Shop as a mega menu of category columns, Collections, Sale
  (highlighted), Blog, Help, and cart and account icons.
- The homepage, shop, cart and categories are critical.

## Documentation site

```
Docs home (/docs)
├── Getting started (/docs/getting-started)
│   ├── Installation (/docs/getting-started/installation)
│   ├── Quick start (/docs/getting-started/quick-start)
│   └── Configuration (/docs/getting-started/configuration)
├── Guides (/docs/guides)
│   └── [Guide] (/docs/guides/guide-slug)
├── API reference (/docs/api)
│   ├── Authentication (/docs/api/authentication)
│   ├── Endpoints (/docs/api/endpoints)
│   └── Webhooks (/docs/api/webhooks)
├── Examples (/docs/examples)
├── Changelog (/docs/changelog)
└── FAQ (/docs/faq)
```

- **Header:** Docs, API, Blog, Community, the code repository, and the
  dashboard.
- **Sidebar:** persistent, with expandable sections; getting started at the top
  and the changelog at the bottom.
- Previous and next links at the bottom of each page.

## Product and content site

```
Homepage (/)
├── Product (/product)
│   └── [Feature] (/product/feature-slug)
├── Solutions (/solutions)
│   ├── [Use case] (/solutions/use-case-slug)
│   └── [Industry] (/solutions/industry-slug)
├── Pricing (/pricing)
├── Blog (/blog)
│   ├── [Category] (/blog/category/slug)
│   └── [Post] (/blog/post-slug)
├── Resources (/resources)
│   └── Guides, templates, webinars, case studies
├── Docs (/docs)
├── Integrations (/integrations)
├── Compare (/compare)
├── About (/about)
│   ├── Careers (/about/careers)
│   └── Contact (/contact)
├── Privacy (/privacy)
└── Terms (/terms)
```

- **Header:** Product, Solutions, Pricing, Resources, Blog, Docs, Integrations,
  and the call to action, with mega menus for Product, Solutions and Resources.

## Small or local business

```
Homepage (/)
├── Services (/services)
│   └── [Service] (/services/service-slug)
├── About (/about)
├── Testimonials (/testimonials)
├── Blog (/blog)
├── Contact (/contact)
├── Privacy (/privacy)
└── Terms (/terms)
```

- **Header:** Services, About, Testimonials, Blog, and Contact as the call to
  action.
- Keep it flat, one or two levels, with every page reachable from the header.
- Add a page per location only for real locations; a service area gets one
  honest page about its coverage.
