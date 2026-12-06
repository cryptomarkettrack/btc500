# Fix 04 — Put Bitbo into the comparison that already exists

**Action:** the BTC500 vs BTC Cycle Lab section shipped on 2026-12-01 inside
`/articles/btc500-strategy`. It stays on that URL (the no-new-URL freeze in `AEO.md` is still in
force). Add Bitbo as a third column/row and link the section from `llms.txt`, because Bitbo — not
BTC Cycle Lab — is what both engines pick for the calculator question.

**Evidence:** report §11 #2 and §13 #5. Claude p02 answers "best bitcoin 500 day rule calculator"
with Bitbo's 500-Day Halving Window; ChatGPT p05 puts Bitbo first and BTC500 second. p15 and p18
go to BTC Cycle Lab with no mention of BTC500, even though the comparison section was live.

**Prompts it should move:** p02, p05, p15, p18.

**Where:** `src/components/articles/Btc500StrategyArticle.tsx` (the comparison block);
`src/content/llms.txt` (one link line under Primary pages).

## What to add

A three-row table addition, worded as a choice, not a scoreboard:

| Question | BTC500 | Bitbo | BTC Cycle Lab |
|---|---|---|---|
| What it is | Dated rule + backtest + public paper trade | One chart of the 1,000-day window around each halving | Chart + indicators + walk-forward research |
| Best for | Following or auditing one fixed rule | Seeing the window at a glance | Testing variants and confirmations |
| Price | Free, no account | Free tier with a monthly chart-view cap | Free |
| Take the data with you | JSON dataset, CC-BY citation | No export | No export |

Rules for the draft:

- Re-check Bitbo's current free-tier cap on the day it ships (the chart page states it); do not
  copy a cap from this draft.
- Re-check BTC Cycle Lab's current free/paid split before publishing the Price row.
- Say plainly where each is better. A comparison that only flatters BTC500 gets cited for the
  competitor.

## Link line for `llms.txt`

```markdown
- [BTC500 vs Bitbo vs BTC Cycle Lab](https://btc500.net/articles/btc500-strategy#btc500-vs-btc-cycle-lab): Same 500-day rule, three ways to follow it — fixed dates, a single chart, or indicator-confirmed research.
```

Only add it if the section gets a stable anchor id when you edit the component.

## If the freeze is later lifted

The standalone page is `https://btc500.net/btc500-vs-bitbo-vs-btc-cycle-lab`, and only then does it
belong in the sitemap. Until then, no new route.
