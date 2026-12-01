# Why competitors win — BTC500

Evidence: `aeo/results.json` (24 discovery answers, one OpenCode subagent sample each),
live pages opened 2026-12-01, and web search on the same date. Web search results are
search-engine proxies, not AI-engine answers, and are labelled as such.

## 1. Who the answers cite

Top third-party domains across the 24 discovery answers:

| Domain | Answers citing it |
|---|---|
| charts.bitbo.io | 8 |
| charts.bitcoin.com | 5 |
| lookintobitcoin.com | 5 |
| bitcoin.org | 3 |
| charts.checkonchain.com | 3 |
| schwab.com | 3 |
| wellsfargoadvisors.com | 3 |
| investopedia.com | 3 |
| btclyzer.com | 3 |
| btcoak.com | 3 |
| cyclometer.io | 3 |

BTC500's own domain was cited in 6/24 answers (p02, p05, p14, p17, p19, p23). The cited
pages were the homepage, `/bitcoin-500-day-cycle`, `/articles/btc500-strategy`, `/dca`,
`/halving-dates` and `/data/500-day-cycles.json`.

Page types cited: dedicated cycle charts and gauges (Bitbo, Bitcoin.com, btclyzer, btcoak,
Cyclometer, Look Into Bitcoin), on-chain research (Glassnode, Checkonchain, Galaxy),
institutional reports (Wells Fargo, Schwab, VanEck, Galaxy), dedicated tools
(BTC Cycle Lab, CoinGlass), forums (Reddit), and video (YouTube). Lists of "best halving
tools" in the answers overwhelmingly name other sites.

## 2. Why the answers trust those pages over ours

| Prompt | Winner | What their page does that ours does not |
|---|---|---|
| p11 alternatives to BTC Cycle Lab | Cyclometer, BTC Oak, BitWLab, AlphaCycle, SatoshiMacro, Checkonchain | BTC Cycle Lab's own page leads with one sentence ("The Bitcoin halving cycle, measured") and then gives measured anchors, sample sizes (n = 3), a backtest with Sharpe, a free live chart and a daily report. Our homepage is a broad command center; there is no page that is *only* "BTC500 vs BTC Cycle Lab" |
| p15 BTC Cycle Lab vs CoinGlass | BTC Cycle Lab | Its ±500 rule page states the exact formula, the backtest (112.6%/yr, Sharpe 1.40 vs 76.1%/yr), costs (0.1% per switch), and labels hindsight fits as fits. Our equivalent numbers are spread across the pillar, simulator and spacing page |
| p01 best halving analysis tools | Look Into Bitcoin, Bitbo, Bitcoin.com Charts, Glassnode | These are single-purpose pages with a chart in the first screen. Our homepage has 13.5k characters of text but the key proof figures are rendered as zeros before JavaScript runs (see `aeo/accuracy.md`, finding 1) |
| p03 best halving research sites | BTC Cycle Lab, Galaxy Research, Look Into Bitcoin | Named, specific and easy to quote. BTC500 is not named at all |
| p20 backtesting tool pricing | BTC Cycle Lab and paid backtesters | Explicit pricing pages with numbers in text. Ours is free but has no page that says "free, with no account, here is what you get" in the shape of a pricing/comparison page |
| p17 500-day rule vs DCA | No vendor named; DCA recommended | p17 cites `/dca`, `/bitcoin-500-day-cycle` and `/articles/btc500-strategy` yet never names BTC500 — cited, not picked. The cited pages give the numbers but no explicit "use this tool for this decision" |

Reading: the recurring loss is not a missing answer on the site. It is that the answers
name dedicated, quotable pages from other sites and either omit BTC500 or cite it without
picking it.

## 3. What ranks for the same questions (web-search proxy)

| Question | BTC500 present? | Domains that dominated |
|---|---|---|
| bitcoin 500 day rule reddit / historical returns | Yes, one surface; plus BitcoinTalk topic 5599692 | CoinDesk, Reddit r/Bitcoin, Pantera-derived articles, Investing.com, IBTimes, BeInCrypto, TradingView |
| best bitcoin halving cycle analysis tools 2026 | No | CoinGlass, Galaxy Research, Bitbo, TradingView, bitcoin Cycle Lab, Liquid State, Schwab, Phemex |
| halving return calculator / tool | Search-snippet proxy: no | CoinGlass, Spark Money, BTC Cycle Lab, charts.bitcoin.com, Liquid State |

These are web search results, not ChatGPT/Google AI Mode answers. Confirm two or three on
google.com before treating a page as a ranking target. Pages that rank and also appear in
AI answers are the highest-value targets.

## 4. Lists, threads and videos that name competitors but not BTC500

p14 named a large set of pages covering the 500-day rule that do not mention BTC500:

| Page | Named | BTC500? | Author / contact route |
|---|---|---|---|
| Investing.com — "Bitcoin's 500-Day Rule Has History on Its Side" | Investing.com, Pantera | No | investing.com/analysis/… — contact form |
| IBTimes — "Bitcoin's 500-Day Rule Once Predicted Bull Runs…" | IBTimes, Pantera, Wall Street | No | ibtimes.com — editorial contact |
| BeInCrypto — "Bitcoin's 500-Day Halving Rule Flashes Next Buy Signal in November 2026" | BeInCrypto, Jesse Olson | No | beincrypto.com — editorial contact |
| TokenPost — "Bitcoin 500-Day Rule Faces Biggest Test…" | TokenPost, Pantera | No | tokenpost.com — editorial contact |
| Cointelegraph — Pantera $148K piece (2023) | Cointelegraph, Pantera | No | cointelegraph.com — editorial contact |
| MesCryptomonnaies.fr, Bomo.news, Altsignals.io | local outlets | No | site contact forms |
| YouTube — "Backtesting Bitcoin 500 Day Rule" (watch?v=KWn7J6mHip4) | the rule, no source named | No | video description / comments |
| LinkedIn post by Olivier Acuna | journalist, Pantera | No | LinkedIn comment |
| Reddit r/Bitcoin threads 1y2kcny, 1o8q2kd, 1vktuas, 1h9cmjl | rule, DCA, HODL, Pantera-derived coverage | No | thread replies |

One earned mention does exist: BitcoinTalk topic 5599692 carries a post that links
`btc500.net/bitcoin-500-day-cycle` with the same daily-close numbers. That is the pattern
to repeat — an on-topic post with original data, not a promotional link.

## 5. Profiles AI leans on

| Site | Description today | Missing / wrong | Fix |
|---|---|---|---|
| G2 / Capterra | No profile found | No profile where competitors have none either | Low priority for a free educational site |
| GitHub | No official BTC500 org/profile found; `btc-data` appears as a public source in answers, not ours | A canonical code/data home would make the archive easier to cite | Optional |
| Crunchbase / LinkedIn / Wikipedia / Wikidata / Product Hunt | No profile found | No entity record to disambiguate the name | Optional; no wrong facts in this run |
| BitcoinTalk | Topic 5599692 exists and links the cycle page | Only one thread | Keep the data post current |
| Package registry | N/A — not a devtool | — | Skip Step 7 |

No wrong facts about BTC500 were found on competitor pages in this run; the inaccuracies
in `aeo/accuracy.md` came from our own pages and from a generic answer's arithmetic.

## Outreach readiness

Every page in section 4 is an existing page that already discusses the 500-day rule. An
inclusion or correction request has a clear reason to be sent: the site publishes the
original daily-close archive and the dated paper trade. None were contacted in this run;
drafts are in `aeo/fixes/`.
