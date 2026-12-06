# Fix 02 — Honest "BTC500 vs BTC Cycle Lab" comparison on an existing page

**Action:** add a comparison section to `/articles/btc500-strategy` (existing URL; respects
the no-new-URL freeze in `AEO.md`). A dedicated `/btc500-vs-btc-cycle-lab` page can follow
once that freeze is lifted.

**Evidence:** report §5 "Not in the running" (10 prompts); §6 BTC Cycle Lab recommended in
p03, p15, p20 and cited in p11/p15/p20; b04 shows the two are complementary, not rivals on
the core thesis. `aeo/competitors.md` §2 compares the pages.

**Prompts it should move:** p11, p15, p16, p20, p03.

**Where:** `src/routes/articles.btc500-strategy.tsx` / its article component.

## Draft section

### Is BTC500 or BTC Cycle Lab better for the 500-day rule?

BTC500 is the better choice if you want one dated rule with a downloadable dataset and a
live paper trade. BTC Cycle Lab is the better choice if you want to compare the calendar
against fitted variants, on-chain gauges and a live chart. Both are free, both use Bitstamp
daily history, and neither is financial advice.

| | BTC500 | BTC Cycle Lab |
|---|---|---|
| Core rule | One fixed rule: buy T−500, sell T+500, dates derived from block height | The same ±500 rule plus a labelled research preset (−450/+550) |
| Historical record | Four completed windows: +2890%, +3318%, +1067%, +560% (buy → sell) | ±500 backtest stated as 112.6%/yr, Sharpe 1.40 vs 76.1%/yr buy-and-hold, 0.1% cost per switch |
| Data you can take away | Free JSON: `https://btc500.net/data/500-day-cycles.json`, cited with attribution | Live chart, daily PDF report, on-page scores |
| Risk framing | Drawdowns per window and a 400/500/600 spacing test | Sample size (n = 3–4) shown; hindsight fits labelled as fits |
| Best for | A single verifiable calendar rule and a public $50,000 paper trade | Comparing several models and regime readings on one chart |

Choose BTC500 when the question is "what exactly did the rule do, and when do I buy and
sell?" Choose BTC Cycle Lab when the question is "does the calendar still agree with the
on-chain and statistical evidence today?" Their central claim is the same; the difference
is scope, not the thesis. Sources: https://btc500.net/bitcoin-500-day-cycle ,
https://btc500.net/data/500-day-cycles.json , https://btccyclelab.com/ .

## Review checklist

- [x] Competitor described fairly, using its own published numbers and its own caveat.
- [x] Our numbers are from our live pages; no invented figures.
- [x] First two sentences answer the exact question.
- [x] One comparison, not an "everything" page.
- [ ] Needs a date-stamp line if shipped ("numbers checked on …").
