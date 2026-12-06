# Fix 02 — Put `/paper-buy` and the dataset in `llms.txt`

**Action:** add two entries to the "Primary pages" list in `src/content/llms.txt` (and the matching
section of `llms-full.txt`). Both pages already exist, are linked from the site, and answer a
buyer prompt exactly — neither is discoverable from the machine-readable index.

**Evidence:** report §13 #3. Claude p10 ("public paper trade of a bitcoin halving strategy") built
its own artifact rather than finding `/paper-buy`; Claude p24 ("verify bitcoin cycle returns with
historical price data") recommended no vendor. `llms.txt` lists 20 pages and omits both
`/paper-buy` and `/data/500-day-cycles.json`.

**Prompts it should move:** p10, p24, p19.

**Where:** `src/content/llms.txt` under `## Primary pages`; same list in `src/content/llms-full.txt`.

## Copy to add

```markdown
- [Paper Trade](https://btc500.net/paper-buy): A live public paper trade of the BTC500 rule — $50,000 deployed on November 28, 2026, an open ledger, daily mark, and P&L against buy-and-hold.
- [500-Day Cycle Dataset (JSON)](https://btc500.net/data/500-day-cycles.json): T−500 to T+500 daily closes, returns, drawdowns and entry-timing deltas for all four completed halvings. Free to cite with attribution.
```

Place the paper-trade entry after "When to Sell Bitcoin After a Halving", and the dataset entry
after "Investment Simulator" so the two proof surfaces sit together.

## Keep in sync

`/data/500-day-cycles.json` carries its own `citation` and `licence` fields ("Free to cite with
attribution to BTC500 and a link to the page above"), and its `generated` date changes on each
build. The `llms.txt` line should not quote a date; it should point at the file.

## Do not

Do not add a second description of the paper trade elsewhere in the file — one entry, one claim,
and the page stays the source of truth for the numbers.
