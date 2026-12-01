# Branded accuracy check — BTC500

Checked 2026-12-01 against the live site. Engine: one OpenCode subagent answer per
branded prompt (`aeo/answers/opencode/b01–b05.md`), with web search where the agent chose
to search. This is a *substitute* for claude.ai or a consumer app; one sample per prompt.
Claims are compared with what the site actually serves today, not with what it once served.

## Branded prompts

| id | What the answer said about BTC500 | Verdict | Evidence |
|---|---|---|---|
| b01 | Free research site built around the 500-day rule; next halving April 2028, buy 28 Nov 2026, sell 25 Aug 2029; simulator, timeline, paper trade, ETF and liquidation tools; educational software, not advice | Correct | https://btc500.net/ , https://btc500.net/llms.txt |
| b02 | Free; no account; simulator accepts any amount; not financial advice | Correct | https://btc500.net/ (FAQ: "Is BTC500 free to use?") |
| b03 | Halving Dates page with every cycle and buy/sell windows; downloadable .ics calendar; live countdown | Correct | https://btc500.net/halving-dates , https://btc500.net/bitcoin-halving-calendar.ics |
| b04 | BTC500 = one auditable calendar rule; BTC Cycle Lab = broader research workstation; both free, both use Bitstamp history, both educational | Correct and fair; cites https://btc500.net/about and https://btc500.net/bitcoin-500-day-cycle | Both homepages read directly |
| b05 | Correct dates and returns; then: "The buy/sell dates move if blocks arrive faster or slower than ten minutes" | **Partly wrong / site contradicts itself** | https://btc500.net/llms.txt says the buy date is fixed once published; the homepage FAQ says the date moves with block times. The answer repeated the FAQ wording. See finding 4 below. |

No answer confused BTC500 with another company, and no answer gave a wrong price, plan or
feature. Branded answers are diagnostics only and are not in the scoreboard.

## Wrong facts found in the wider run

### 1. Server-rendered proof figures read as zeros

| | |
|---|---|
| Claim | Homepage says "0/4 Completed cycles higher", "+0% Avg return per cycle", "+0% Best completed window" in the raw HTML |
| Truth | All four completed windows finished higher; the table on the same page lists 29.9x, 34.2x, 11.7x and 6.60x |
| Source of the wrong claim | `src/components/home/CounterRoll.tsx`: state starts as `null` and renders `"0"`; `src/components/home/ProofBand.tsx` lines 44–88. The real values only appear after hydration and an IntersectionObserver animation |
| Cited by an answer? | Not directly cited in this run, but any crawler reading raw HTML sees the zeros. The site's own record is the highest-value fact on the page |
| Fixable? | Yes — one file. Render the final value in the initial HTML and animate only after mount |

### 2. Dated articles still quote an old buy date

| | |
|---|---|
| Claim | "November 30, 2026" as the BTC500 buy date |
| Truth | The live, published buy date is **November 28, 2026**; the paper position opened at that date |
| Where it is | 15 source files (7 article components, 7 route/FAQ entries and `ArticleDateNotice.tsx`) still contain Nov 30. Live pages checked: `/articles/solar-eclipse-bitcoin-halving` (7 × Nov 30), `/articles/doctor-profit-bitcoin-october-2026` (1 ×), plus Goldman-vs-Blackrock, SEC-cancels-vote, bitcoin-casino-searches, why-bitcoin-pumped, bitcoin-80k-breakout and bitcoin-week-ahead |
| Mitigation already in place | Each article page renders an "Live date" strip from `src/components/articles/ArticleDateNotice.tsx`, seeded by the root loader so the live date is in server HTML. The article bodies honestly say "under the April 13, 2028 projection used when this was published" |
| External evidence | Web search on 2026-12-01 still returns snippets saying "November 30, 2026" and "November 29, 2026" for several btc500.net pages — stale index snapshots remain what searchers and engines see |
| Cited by an answer? | Not in this run's answers, but these are the pages an engine would use to check a date. One answer (p21) independently computed Nov 29 from April 12, 2028, so conflicting dates already exist on the web |
| Fixable? | Yes, but the cheapest high-value fix is to align the *rule statement* (finding 4) and request re-indexing of the dated articles, not to rewrite 15 historical snapshots |

### 3. An answer citing BTC500 got its date wrong

| | |
|---|---|
| Claim | p02: "the 500-days-before buy window is late November 2026 (≈Nov 19–29)" |
| Truth | The published buy date is a single fixed date, Nov 28, 2026 |
| Cited source | The answer cites https://btc500.net and https://btc500.net/articles/btc500-strategy — so the site is being used as a source and the date is still softened into a range |
| Fixable? | Partly — make the buy date a single, quotable sentence with the date in text on the cited page; the rest is the answer engine's phrasing |

### 4. The site contradicts itself on whether the buy date moves

| | |
|---|---|
| Claim | Homepage FAQ: "The BTC500 buy date is Nov 28, 2026 … That date moves if Bitcoin blocks come in faster or slower than ten minutes." `ArticleDateNotice.tsx` similarly says "the calendar day moves with block height". |
| Truth | `https://btc500.net/llms.txt`: "The buy date is fixed once published (the paper position is opened on it); the halving and sell estimates move with block times." The paper buy is dated Nov 28 at $59,837 |
| Impact | The estimate can move, but once the buy date is published and the paper trade opened it does not. Answer engines reading two opposite rules can produce either answer; b05 reproduced the "moves" version |
| Fixable? | Yes — align the FAQ wording and the article notice with the live/llms.txt rule, on existing files |

## Method notes

- Five branded answers, one sample each; the five were accurate on prices/plans/features
  (there is no paid plan), so the wrong-fact list is dominated by site-side defects rather
  than by model confusion.
- Competitor comparison pages were checked first as the method requires: `btccyclelab.com`
  makes claims about the ±500 rule but says nothing false about BTC500 in the pages read.
- No correction emails were sent; drafts are in `aeo/fixes/` only.
