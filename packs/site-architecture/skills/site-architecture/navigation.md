# Navigation patterns

## Header

**Simple header** (four to six items), for small businesses, simple products and
portfolios:

```
[Logo]   Features   Pricing   Blog   About   [Call to action]
```

- The logo links to the homepage.
- The call-to-action button is last and visually distinct.
- Items are ordered by priority, most visited first.
- The current page is marked.

**Mega menu**, for products with many features, shops with many categories and
large content sites:

```
[Logo]   Product ▾   Solutions ▾   Resources ▾   Pricing   Docs   [Call to action]

Product ▾
  Features        Platform       Integrations
  Reports         Security       Payments
  Automation      API            Email
  Dashboards      Compliance     Calendar
  [See all features]
```

- Two to four columns, grouped by feature area, use case or audience.
- A "see all" link at the bottom.
- No dropdowns inside the mega menu.
- A short description under an item when its label alone is unclear.

**Split header**, for products with both marketing pages and a sign-in: page
navigation on one side, sign-in and sign-up on the other.

## Footer

- **Columns** (most sites): three to five themed columns, such as product
  (features, pricing, integrations, changelog, security), resources (blog,
  guides, templates, case studies), company (about, careers, contact, press) and
  legal (privacy, terms).
- **Minimal** (simple sites, landing pages): the logo, copyright, privacy,
  terms, contact.
- **Expanded** (sites that use the footer for search): add columns for
  comparison pages, use cases, integrations or popular articles.

## Sidebar

**Documentation:** a persistent sidebar with collapsible sections (getting
started, guides, API reference, examples, changelog). The current page is
highlighted, the active section expanded, search at the top, previous and next
links at the bottom of the content, and the sidebar stays in view on scroll.

**Blog:** categories with post counts, popular posts, a newsletter sign-up.

## Breadcrumbs

```
Home > Features > Reports
Home > Blog > Category > Post title
```

- One separator, `>` or `/`, used everywhere.
- Every segment is a link except the current page, which is plain text.
- Leave out the current page when its title is already visible as the main
  heading.
- Mark them up with `BreadcrumbList` structured data, preferably as JSON-LD:

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://example.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Features",
      "item": "https://example.com/features"
    },
    { "@type": "ListItem", "position": 3, "name": "Reports" }
  ]
}
```

## Mobile

**Menu button:** all items fold into a menu that opens full screen or as a
panel. Keep the call to action visible without opening the menu, put search in
the menu, and use an accordion for nested items.

**Bottom tab bar**, for web apps and mobile-first products: three to five items,
each an icon with a label, the current one clearly marked, the most important
action in the middle.

## Mistakes to avoid

- Eight or more header items.
- Dropdowns inside dropdowns.
- Icons without labels.
- Primary navigation hidden behind a menu button on desktop.
- Navigation that differs between pages, except between the app and the
  marketing site.
- Desktop navigation that does not work on a phone.
- A footer with 50 unorganized links.
- Breadcrumbs that do not match the URL.

| Problem                         | Fix                                          |
| ------------------------------- | -------------------------------------------- |
| Too many items                  | Group them into dropdowns or a mega menu     |
| Visitors cannot find pages      | Add search, use clearer labels               |
| Visitors leave from the menu    | Offer fewer choices with clearer labels      |
| Pages for search are not linked | Link them from the footer or a resources hub |
| Mobile navigation is broken     | Test on real devices                         |

## Navigation and search

Links in navigation pass ranking signals. Header links carry the most, so put
the most important pages there. Footer links carry less but suit comparison and
location pages. Sidebar links strengthen a section, such as blog categories or
doc sections. Breadcrumbs give structure, especially with structured data.
Navigation must be plain HTML links a crawler can follow, with descriptive
anchors: "Reporting features", not only "Features".
