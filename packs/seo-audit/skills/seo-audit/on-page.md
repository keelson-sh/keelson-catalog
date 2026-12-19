# On-page and content checks

Run these once crawling and the technical foundations are sound.

## Titles

A title has two jobs: match the query, and win the click against the other
results.

**Check for:** a unique title per page, the main query near the front, about 50
to 60 characters, a reason to click, agreement with the page's main heading, and
a pattern that fits the page type.

**Start from the results page.** Search the page's target query first. The
titles already ranking show the format the engine rewards for it (lists, guides,
tools, product pages, comparisons), the words searchers expect ("best", "free",
"template", "vs", a year), and the gap: what every title promises and none
delivers. Match the format, use the expected words, differentiate on the gap.

**Default structure:**
`[Main query] + [reason to click] + [brand, if it helps]`. The query comes
first. The reason is a number, an outcome, a scope ("for small shops"),
freshness or a format ("free template"). The brand comes last, and only when it
is known well enough to add clicks. Engines truncate by pixel width, so keep the
important words in the first 50 characters.

| Page type          | Pattern                                                               |
| ------------------ | --------------------------------------------------------------------- |
| Product or feature | `[Category] for [Audience] \| [Brand]`                                |
| Pricing            | `[Brand] Pricing: Plans and Costs`                                    |
| Comparison         | `[A] vs [B]: [the deciding difference]`                               |
| Alternatives       | `[N] Best [Competitor] Alternatives ([Year])`                         |
| List               | `[N] Best [Things] for [Audience] in [Year]`                          |
| How-to             | `How to [Task]`, or `How to [Task] Without [Obstacle]`                |
| Definition         | `What Is [Term]? [Short payoff]`                                      |
| Guide              | `[Topic]: A Complete Guide for [Audience]`                            |
| Template or tool   | `Free [Thing] [Template or Calculator] ([Format])`                    |
| Troubleshooting    | `How to Fix [Problem]`, or `[Error]: What It Means and How to Fix It` |

Use "free", a year or a number only when the page delivers it. Keep the title,
main heading, URL slug and meta description on the same topic. Do not change a
slug to chase a year; change the title.

**Rewritten titles.** Engines replace titles that are much too long, stuffed
with keywords or repeated boilerplate, out of line with the main heading, or
generic ("Home"). When the results show a different title from the one written,
tighten it and align it with the heading.

**Bulk audits.** Work from a crawl export (URL, title, main heading, length,
indexable) and the queries per page when available. Return a table the owner can
approve line by line: page, current title, proposed title, reason. Give two or
three options only for the pages that matter most; one proposal per page for the
rest.

## Meta descriptions

- Unique per page, about 150 to 160 characters.
- The main query, a clear value and a reason to click.
- Common issues: duplicates, generated filler, too long or too short.

## Headings

- One main heading (`h1`) per page, containing the main query.
- A logical hierarchy with no skipped levels.
- Headings that describe the content, not used for styling.

## Content

- The main query in the first 100 words, related terms used naturally.
- Enough depth to answer the search intent, better than what ranks now.
- **Thin content:** pages with little unique content, tag and category pages
  with no value, doorway pages, duplicates and near-duplicates.

## Images

Descriptive file names, alt text that describes each image, compressed files in
modern formats, lazy loading below the fold, responsive sizes.

## Internal links

- Important pages get the most links, with descriptive anchor text.
- No broken internal links, no orphan pages.
- Watch for over-optimized anchors, buried important pages, and footers or
  sidebars stuffed with links.

## Keyword targeting

- **Per page:** one clear main query, with the title, main heading and URL
  aligned, and content that satisfies the intent.
- **Across the site:** a map of queries to pages, no major gaps, topic clusters,
  and no two pages targeting the same query. When two pages compete, pick one
  owner, merge the useful parts of the other into it, and redirect.

## Content quality

**Experience, expertise, authority, trust:**

- First-hand experience, original data, real examples.
- Visible authors with relevant credentials, accurate and sourced claims.
- Recognition in the field: citations and mentions by others.
- A transparent business: contact details, privacy policy and terms, HTTPS.

**Depth and freshness:**

- The topic is covered fully and follow-up questions are answered.
- Facts and examples are current. Flag freshness bumps that change only the
  date: change the visible update date and `dateModified` only for real content
  edits, keep the original `datePublished`, and keep the visible and structured
  dates consistent. A year swap, a typo fix or a redeploy alone does not count.

**Engagement,** when analytics are available: time on page, bounce rate in
context, pages per session, return visits.
