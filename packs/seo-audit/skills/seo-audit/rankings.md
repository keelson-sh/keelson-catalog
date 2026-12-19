# Rankings push

An audit finds what is broken. This is the next step: moving pages that already
rank onto the first page, and shipping new pages so they start strong. Both are
cheaper than winning a query from nothing, because the engine already treats the
site as relevant.

## Find the candidates

From the webmaster reports, pull query and page pairs for the last 28 days, and
compare with the previous period to filter out spikes:

| Bucket             | Filter                                                                     | Fix                                  |
| ------------------ | -------------------------------------------------------------------------- | ------------------------------------ |
| Striking distance  | Average position 8 to 20, impressions above a floor that fits the site     | Content and links                    |
| Weak click-through | Position 1 to 5, click-through well below other pages at similar positions | Title and meta description           |
| Near the top       | Position 4 to 7 on a query that brings revenue                             | Content, links, snippet-ready format |

Before comparing periods, check the engine's notes on data anomalies; a
reporting error can distort impressions and positions while clicks stay right.

Rank by business value: a position-11 query that brings demo requests beats a
position-9 glossary term with three times the impressions.

Check first whether two of the site's pages rank for the same query. Positions
then bounce between them and neither climbs: pick one owner, merge the useful
parts of the other into it, and redirect.

## Diagnose against the top three

Open the three results above the page and write down the concrete reason each
one wins. Usually one of:

- **Intent:** they answer the question asked; the page answers a neighboring
  one.
- **A missing section:** they cover a sub-question the page skips. Related
  questions on the results page and the subheadings of the top results show what
  searchers expect.
- **Freshness:** their facts, screenshots or year are current.
- **Format:** they have the table, steps or tool the query calls for.
- **Links:** more and stronger pages link to them.

If you cannot name a reason, do not guess with a rewrite. The gap is more likely
authority than the page, and the fix is earning links, not content.

## Make the smallest change that closes the gap

- Answer the query in the first two sentences, then expand. Answer engines and
  summaries tend to quote that passage.
- Add the missing section instead of rewriting the page; a page that ranks has
  signals worth keeping.
- Put the query in the title and main heading if it reads naturally.
- Add internal links from the strongest related pages, with anchors that
  describe the target. This is often the biggest single lever.
- Refresh what is stale: facts, screenshots, the year, broken links.
- For weak click-through, change only the title and meta description, so the
  result can be attributed (see [on-page.md](on-page.md#titles)).

Record the starting position, impressions and click-through, then wait three to
four weeks before judging or changing the page again. If two rounds move
nothing, stop: the limit is intent or authority, which more on-page work will
not fix.

## Shipping a new page

- [ ] Linked from at least three relevant existing pages, with descriptive
      anchors.
- [ ] A unique title and meta description matching the target query.
- [ ] One main heading, aligned with the title.
- [ ] A self-referencing canonical.
- [ ] Listed in the XML sitemap.
- [ ] Structured data where the page type supports it.
- [ ] The main content in the server-rendered HTML, not only after client-side
      scripts runs.
- [ ] Indexable: no stray `noindex`, not blocked by the robots rules.
- [ ] Linked to the right conversion path.

After it ships, request indexing once in the webmaster reports; asking again
does not speed anything up. If it is not indexed after a few weeks, check the
causes under indexing in [technical.md](technical.md#indexing) instead of
resubmitting.
