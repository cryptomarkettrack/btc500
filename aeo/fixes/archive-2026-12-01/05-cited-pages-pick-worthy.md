# Fix 05 — Make the pages AI already cites actually pick BTC500

**Action:** add an answer-first block to two existing pages: `/dca` (cited in p17 but no
vendor recommended) and `/paper-buy` (p10 says no verified public paper trade exists,
although this page is one).

**Evidence:** report §5 "Cited, not picked" (p17) and "Open ground" (p10, 8 prompts total);
`aeo/competitors.md` §2.

**Prompts it should move:** p17 (500-day rule vs DCA), p10 (public paper trade), p19/p23
(data and dates) indirectly.

**Where:** `src/routes/dca.tsx` / `src/components/dca/DcaComparisonPage.tsx` and
`src/routes/paper-buy.tsx` / its component. Existing URLs only.

## Draft — `/dca` lead (as visible text and matching FAQ answer)

> **Which is better for the 500-day rule: lump sum or DCA?** For the same $10,000 over the
> four completed BTC500 windows, the lump-sum entry ended at $823,482 versus $820,475 when
> the buy was spread over 30 days. Lump sum led in 2 of 4 windows. Neither wins in general:
> if price falls after the signal, a spread buys cheaper; if it rises, lump sum wins. Use
> BTC500's DCA comparison when you want that exact trade-off on dated historical prices.
> Historical observation, not a forecast; fees, spreads and taxes are excluded.

Numbers checked against the live `/dca` page on 2026-12-01. Keep the existing FAQ and
FAQPage schema in sync with this wording.

## Draft — `/paper-buy` lead

> **Is there a public paper trade of the Bitcoin 500-day halving rule?** Yes. BTC500 opened a
> $50,000 paper position on November 28, 2026 at $59,837 (T−500) and will close it on
> August 25, 2029 (T+500). Every day's entry, mark and P&L are on this page; the price is a
> live spot mark and the position is paper only, not financial advice.

This is the exact question p10 answered with "no verified public paper trade exists", so the
phrase and the dated log need to be in the first sentence and in raw HTML.

## Review checklist

- [x] $823,482 / $820,475 and 2 of 4 are from the live page, not invented.
- [x] Entry date, entry price and sell date match `/paper-buy` and `/llms.txt`.
- [x] Both drafts answer the question in the first two sentences.
- [x] Caveat (small sample, no fees/taxes, not advice) retained.
- [ ] Not yet applied — owner approval required.
