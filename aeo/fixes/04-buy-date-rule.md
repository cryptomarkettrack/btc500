# Fix 04 — Say the same buy-date rule everywhere

**Action:** make one statement of the rule across `/llms.txt`, the homepage FAQ and the
article live-date strip: the *estimate* moves with block height; the *published buy date*
is fixed once the paper position opens. Then ask search engines to re-index the dated
articles so snippets stop showing Nov 29/30.

**Evidence:** `aeo/accuracy.md` findings 2 and 4; report §9. Fifteen source files carry a
Nov 30, 2026 quote; the live date is Nov 28, 2026. Branded answer b05 reproduced the
"moves" wording. p02 softened the date into a range while citing our site.

**Prompts it should move:** p02, p21, p23.

**Where:** `src/content/llms.txt`, `src/lib/cycle-faq.ts` (line 15), the homepage FAQ copy
that uses it, `src/components/articles/ArticleDateNotice.tsx`, and the article
title/meta of the most-quoted dated articles. No new URL.

## Draft copy — one rule sentence

> The next halving estimate moves with block height. The BTC500 buy date is fixed once
> published — the $50,000 paper position opened on November 28, 2026 at $59,837. The halving
> and sell estimates still move with the block-height projection; see the live schedule at
> https://btc500.net/halving-dates.

Replace the cycle-faq wording "that date moves if blocks arrive faster or slower than ten
minutes" with: "the estimate moves with block times; the published buy date does not,
because the paper position is opened on it."

In `ArticleDateNotice.tsx`, replace "the calendar day moves with block height" with "the
earlier projection was superseded when the buy date was published on November 28, 2026".

## Re-index step (owner action)

After shipping, resubmit the sitemap in Google Search Console and Bing Webmaster Tools and
request indexing for the dated article URLs. Do not rewrite the historical snapshots;
the "published under the April 13, 2028 projection" wording is honest. The aim is fresh
snippets and one unambiguous rule, not erasing article dates.

## Verification

1. `npm run typecheck`, `npm test`, production build.
2. Check live HTML for the new wording on `/`, `/llms.txt` and any article page.
3. Re-check web-search snippets after re-indexing; record in `aeo/fixes/shipped.md`.

## Review checklist

- [x] Buy date, price and rule match the live site.
- [x] Historical projection is labelled as such, not silently changed.
- [ ] Not yet applied — owner approval required.
