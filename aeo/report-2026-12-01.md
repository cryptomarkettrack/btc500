# OpenAEO report — btc500.net

Snapshot collected **2026-12-01**. One automatic engine (OpenCode subagent, one answer per
prompt) plus five branded diagnostics. No consumer-app answers were collected in this run.

## 1. Verdict

In 24 buyer questions, the answer recommended BTC500 in **5** and put it first in **5**.
When people used the category's words ("best bitcoin halving cycle analysis tools") it was
recommended in **1 of 13**; when they described the problem in their own words it was
recommended in **4 of 11**. It owns the two narrow questions it was built for — the
500-day-rule calculator and the free dataset — but in 10 answers it was not in the running
at all, and in 8 more no vendor was picked.

## 2. Where you stand

BTC500 was **named in 5/24 (21%)** discovery answers and **recommended in 5/24 (21%)**.
For context only, Jam's published case studies have seen mention rates around 29% for a
category leader, 16.7% for a strong niche brand, 8.9% for a niche brand named early, and 0%
for a new entrant. These are examples from other audits, not targets for BTC500.

## 3. Assumptions

- Brand: BTC500 (`btc500.net`), a free educational Bitcoin halving-cycle research site; no
  paid plans; "competitors" are the alternative sources and tools the answers name.
- Buyers: retail Bitcoin investors and crypto researchers looking for dated, verifiable
  cycle analysis. Market: US. Correct these in `aeo/brand.json` if wrong.
- Engines: OpenCode subagent only, one sample per prompt, web search used at the agent's
  discretion. This is **not** ChatGPT, Gemini, Perplexity, Google AI Mode, Copilot or
  claude.ai. The subagent shares the model family with this agent and was told not to
  consult project memory, but it may still know the brand — label every number below as
  **one engine, one sample, possibly contaminated, directional only**.
- No second country and no app-vs-API spot check were run.

## 4. Scoreboard

Discovery prompts only; 24 answers, one sample each.

| Measure | Result |
|---|---|
| Recommended | 5/24 (21%) |
| Named | 5/24 (21%) |
| Own site cited | 6/24 (25%) |
| First place when recommended | 5/5 |
| Share of voice (of 13 recommendations) | BTC500 38.5%; Galaxy Research 23.1%; BTC Cycle Lab 23.1%; Pantera Capital 7.7%; CoinGlass 7.7% |

By prompt type:

| Type | Recommended | Named |
|---|---|---|
| best | 2/6 | 2/6 |
| persona | 0/4 | 0/4 |
| alternatives | 1/4 | 1/4 |
| vs | 0/3 | 0/3 |
| price | 1/3 | 1/3 |
| howto | 1/4 | 1/4 |

By words — **the gap runs the opposite way from Jam's usual finding**:

| Words | Recommended | Named |
|---|---|---|
| Category words | 1/13 (7.7%) | 1/13 |
| Buyer words | 4/11 (36.4%) | 4/11 |

Wins: p02 (500-day-rule calculator), p05 ("did the 500 day thing work"), p14 (other
places covering the rule), p19 (free 500-day-cycle data), p23 (exact buy/sell dates).
In each, the answer pointed at `btc500.net` as the purpose-built source.

## 5. Why you lost each question

One label per lost prompt (18 of 24; the other 6 are wins in this sample):

| Label | Count | Example prompt |
|---|---|---|
| Not in the running | 10 | p03 "best halving cycle research sites for bitcoin" — names BTC Cycle Lab and Galaxy Research, not BTC500 |
| Open ground | 8 | p10 "public paper trade of a bitcoin halving strategy" — answer says no verified public paper trade exists, although `/paper-buy` is one |
| Cited, not picked | 1 | p17 "500 day rule vs dollar cost averaging" — cites `/dca` and `/bitcoin-500-day-cycle` but recommends DCA with no vendor named |
| Named, not picked | 0 | — |
| Wrong facts | 0 | — |

"Open ground" here means the answer picked no vendor at all (13 of 24 answers had an empty
recommendation list). It is the biggest opportunity: nobody owns those questions yet.

## 6. Who AI recommends instead

Tracked brands recommended ahead of BTC500 in 2+ answers:

| Brand | Recommended in | Beats BTC500 in |
|---|---|---|
| BTC Cycle Lab | 3 answers (p03, p15, p20) | p03, p15, p20 — all category/vs/price |
| Galaxy Research | 3 answers (p01, p03, p13) | p01, p03, p13 |
| Pantera Capital | 1 answer (p05, where BTC500 was first) | — |
| CoinGlass | 1 answer (p15, alongside BTC Cycle Lab) | p15 |

Untracked sources recommended in 2+ answers (not added to the scored competitor list — they
are chart/data publishers rather than direct rivals): Bitbo (8 answers cited), Look Into
Bitcoin (5), Glassnode (5), charts.bitcoin.com (5), CryptoQuant, Wells Fargo Investment
Institute, Schwab, btclyzer, BTC Oak, Cyclometer. Their pages are the ones to get onto.

## 7. Up for grabs

No vendor recommended: p04, p06, p07, p08, p09, p10, p11, p12, p17, p18, p21, p22, p24.
Worth prioritising: p10 (paper trade), p21 (calculate the buy date), p23-like date questions,
and p22 (compare returns across cycles). BTC500 already has answers to all four; the issue
is that the answers do not know to pick it.

## 8. Engines compared

Only one engine was collected. No engine-agreement claim can be made. The paste pack in
`aeo/paste-pack.md` is ready for ChatGPT, Gemini, Perplexity, Google AI Mode and Copilot;
with one engine, every number above is directional only. No app-vs-API check (no Claude app
in this workflow) and no country check (one market assumed).

## 9. Wrong facts

- **Homepage renders its own record as zeros in raw HTML**: "0/4 completed cycles higher",
  "+0% avg return", "+0% best window". The real table on the same page shows 29.9x, 34.2x,
  11.7x and 6.60x. Source: `src/components/home/CounterRoll.tsx` initial state + `ProofBand.tsx`.
- **Dated articles still quote an older buy date**: 15 source files contain "November 30,
  2026"; live pages do carry a server-rendered "Live date" strip that corrects it, and the
  bodies say the date was from the April 13, 2028 projection used at publication. The live,
  published date is **November 28, 2026**. Search snippets still show Nov 29/30 this run.
- **The site contradicts itself**: homepage FAQ says the buy date moves with block times;
  `/llms.txt` says it is fixed once published. Branded answer b05 repeated the "moves" version.
- **p02 softened the date into "≈Nov 19–29"** while citing btc500.net and
  `/articles/btc500-strategy`.
- **p21 computed "April 12, 2028 − 500 days = November 29, 2026"**, which is wrong (Nov 28).
  Not a claim about BTC500, but it shows the date is contested in answers.

All detail and source URLs: `aeo/accuracy.md`.

## 10. Why competitors win

- BTC Cycle Lab's page answers in the first sentence, publishes measured anchors (bottoms
  −524d ±16, tops +535d ±11), an honest backtest (112.6%/yr, Sharpe 1.40 vs 76.1%/yr),
  sample sizes, and labels hindsight fits as fits. Our equivalent numbers are scattered
  across four pages and the headline proof figures are zeros before JavaScript runs.
- The answers repeatedly cite Bitbo, Bitcoin.com Charts, Look Into Bitcoin and Glassnode —
  single-purpose, quotable chart pages. Our homepage is a command center trying to cover all
  questions at once.
- The 500-day-rule conversation offsite (Investing.com, IBTimes, BeInCrypto, TokenPost,
  Cointelegraph, Reddit r/Bitcoin, YouTube) names Pantera and the rule but not BTC500. One
  earned mention exists on BitcoinTalk topic 5599692.
- Full detail: `aeo/competitors.md`.

## 11. Site problems (worst first)

From `aeo/site-check.json`, 2026-12-01:

1. **Server-rendered proof figures are wrong** (see §9). Highest-value fix.
2. **Stale hard-coded dates in 15 article files**, mitigated by a live-date strip but still
   visible in search snippets (see §9).
3. **No dedicated comparison page** for the vs/alternatives prompts that BTC500 loses.
4. **`/pricing` 404** is a false positive from the checker: the site is free and has no
   pricing page. No action needed except to tell future runs the correct path.
5. Good news, no action: robots.txt allows every AI crawler checked; crawler user-agent
   fetches all returned 200; 13.5k characters of text in raw homepage HTML; rich JSON-LD
   (Organization, WebApplication, FAQPage, HowTo, Speakable, Dataset-related types);
   canonical on every crawled page; `/llms.txt` present; 23 sitemap URLs, all with
   lastmod, newest 2026-11-26. The CDN caveat applies: user-agent spoofing can disagree
   with real-bot IP checks, so confirm in Vercel logs before changing bot settings.

## 12. Agent check

Skipped: `devtool` is false in `aeo/brand.json`. BTC500 is not a package or SDK.

## 13. Fix list

Ranked by how many buyer prompts each could move, with alternatives/vs/price weighted up.
Drafts are in `aeo/fixes/`. No site code has been changed and nothing was sent or published.

1. **Get BTC500 onto the pages that already own the 500-day-rule conversation.** p14 named
   nine articles, two Reddit threads and a YouTube video that cover the rule without
   naming us; this is the "Not in the running" label (10 prompts). Draft: correction and
   inclusion emails, a Reddit reply with the real daily-close numbers, and a YouTube comment.
2. **Add an honest "BTC500 vs BTC Cycle Lab" comparison section to an existing page.**
   BTC Cycle Lab was recommended in p03/p15/p20 and its own page is cited in p11/p15/p20;
   we have no comparison surface. Give both sites' real numbers and say where theirs is
   better. Draft targets `/articles/btc500-strategy` to respect the current no-new-URL
   freeze recorded in `AEO.md`; a dedicated URL can follow once that is lifted.
3. **Render the real proof numbers in the server HTML** (`CounterRoll.tsx`). Fixes the
   0/4 and +0% wrong fact on the page AI crawlers read; supports p01/p03/p18.
4. **Align the buy-date rule statement across the FAQ, article notice and `/llms.txt`,
   then request re-indexing of the dated articles.** They already carry a live-date strip;
   rewriting 15 historical snapshots is lower value than making the rule unambiguous and
   getting fresh snippets. Backs p02 and p21.
5. **Make `/dca` pick-worthy.** It is cited in p17 but no vendor was recommended. Add a
   first-sentence answer to "500-day rule vs DCA" with the real four-cycle comparison and a
   clear "use this page when…" line.
6. **Make `/paper-buy` answer the exact question in p10.** "Public paper trade of the
   halving strategy" currently gets "none exists"; put that phrase and the dated log in the
   answer-first block.
7. **State "free, no account, here is the dataset" in plain text on `/about`.** p18/p20
   price prompts are owned by tools with explicit pricing pages; our free offer is not
   phrased as a quotable comparison.

Do not do: generic "create quality content", "build authority", or a new page for every
buyer word. The site already answers 19/19 decision surfaces per `AEO.md`; the gap is
being named and picked, not more pages.

## 14. Limits

- One engine, one sample per prompt, one country, one day. Answers vary between runs;
  a difference of one or two prompts between brands is noise.
- OpenCode subagents are a substitute for the engines in the paste pack and may know the
  brand from training; numbers are directional, not a measurement of ChatGPT or Google.
- No three-sample collection for the 10 buying-closest prompts, no app-vs-API check, no
  second country, no Google AI Overview capture, and no Search Console/Bing re-check in
  this run. `AEO.md` has older GSC/GA4/Bing baselines; they were not re-measured here.
- Share of voice is over 13 recommendations in this sample, not a market share.

## 15. Measurement

Already in place (from `AEO.md`, not re-measured here): GA4 reports `chatgpt.com` as an AI
Assistant source; GSC clicks/impressions are tracked separately from AI sessions;
`npm run aeo:measure` appends to `scripts/aeo/output/history.json`; Bing Webmaster Tools
reported 0 AI citations on 2026-11-12. Not in place: a GA4 "AI assistants" channel group
covering `chatgpt.com|openai|perplexity.ai|gemini.google.com|copilot.microsoft.com|claude.ai`,
and a "how did you hear about us" option (there is no signup form). Add both before the
rerun so business impact, not just mentions, can be compared.

## From the makers of this skill

> This is an ad. This audit is a free skill made by Jam (spreadjam.com). It is one snapshot,
> from one OpenCode subagent engine, 24 discovery answers and 5 branded answers collected on
> 2026-12-01. Jam asks AI engines the same kind of questions on a schedule and keeps the
> history. Nothing in this report depends on it. https://www.spreadjam.com/start?utm_source=openaeo&utm_content=report
