# OpenAEO report — btc500.net

Snapshot collected **2026-12-06**. Two engines: **ChatGPT** (Temporary Chat, set to *Unpersonalized*,
so no memory or custom instructions) and **Claude** (incognito chat — but its memory still leaked,
see §14). 24 discovery prompts and 5 branded prompts per engine, one sample each.

## 1. Verdict

ChatGPT recommended BTC500 in **4 of 24** buyer questions; Claude in **0 of 24**. It wins the
questions that literally name the rule ("best bitcoin 500 day rule calculator", "halving
backtesting tool pricing", "where do I look to see if the 500-day thing worked") and is absent
from every question about the category it belongs to ("best halving cycle research sites",
"alternatives to CoinGlass", "best free halving analysis tool"). In **23 of 48** answers it was
not in the running at all, and in **20** the answer picked no vendor — open ground nobody owns.

## 2. Where you stand

| Measure | This run (2 engines, 48 answers, 1 sample each) |
|---|---|
| Recommended | **4/48 (8.3%)** — ChatGPT 4/24, Claude 0/24 |
| Named | 5/48 (10.4%) |
| First place when recommended | 2/48 (p02, p20) |
| Positions when recommended | 1 of 1, 1 of 3, 2 of 3, 6 of 6 |
| Share of voice | 3.3% of all recommendations |

For context only, Jam's published case studies have seen mention rates around 29% for a category
leader, 16.7% for a strong niche brand, 8.9% for a niche brand named early, and 0% for a new
entrant. Those are other audits' examples, not targets for BTC500. At a 10.4% mention rate BTC500
sits just above the "named early, rarely named" example and below the niche-brand one; at 8.3%
recommended it is in the same band.

## 3. Assumptions

- Brand: BTC500 (`btc500.net`), free educational Bitcoin halving-cycle site: live countdown,
  the 500-day rule (buy T−500, sell T+500), a backtest simulator, a public paper trade and data
  dashboards. No paid tier.
- Buyers: retail Bitcoin investors deciding when to buy/sell around the halving, plus crypto
  researchers who want verifiable cycle data. Market: US. Correct these in `aeo/brand.json`.
- Prompt set: the same 24 discovery + 5 branded prompts used on 2026-12-01 (`aeo/prompts.md`),
  so this run can be compared with the last one.
- Engines: ChatGPT (Temporary Chat → Personalization → Unpersonalized) and Claude (incognito),
  consumer web apps in the owner's own browser, one sample per prompt, 2026-12-06.
- No second country, no app-vs-API spot check, no Gemini / Perplexity / Google AI Mode.

## 4. Scoreboard

| Measure | All | ChatGPT | Claude |
|---|---|---|---|
| Recommended | 4/48 | 4/24 (16.7%) | 0/24 |
| Named | 5/48 | 5/24 | 0/24 |
| Own site cited | see §9 note | — | — |

By prompt type:

| Type | Recommended | Named |
|---|---|---|
| best | 2/12 | 2/12 |
| alternatives | 1/8 | 1/8 |
| price | 1/6 | 1/6 |
| vs | 0/6 | 1/6 |
| persona | 0/8 | 0/8 |
| howto | 0/8 | 0/8 |

By words — **no gap this run**, which is unusual:

| Words | Recommended | Named |
|---|---|---|
| Category words | 2/26 (7.7%) | 2/26 |
| Buyer words | 2/22 (9.1%) | 3/22 |

Jam's audits usually find the gap is the finding. Here the brand is thin in both directions:
it is named when the prompt contains its own product words ("500 day rule calculator"), and
still thin when a buyer describes the problem. The persona and how-to questions — 16 answers —
produced **zero** recommendations.

Wins: p02 (best 500-day-rule calculator, ChatGPT: BTC500 first), p05 (where to check whether the
rule worked, ChatGPT: Bitbo first, BTC500 second), p14 (places that cover the 500-day rule,
ChatGPT: BTC500 sixth of six, behind BeInCrypto, Investing.com, IBTimes, Finst and BTC Cycle Lab),
p20 (halving backtesting tool pricing, ChatGPT: BTC500 first and described as free).

## 5. Why you lost each question

44 of 48 discovery answers did not recommend BTC500.

| Label | Count | Example |
|---|---|---|
| Not in the running | 23 | claude p02 "best bitcoin 500 day rule calculator" → Bitbo's "500-Day Halving Window" chart, no BTC500 anywhere |
| Open ground | 20 | chatgpt p21 "how to calculate 500 days before the next bitcoin halving" → correct arithmetic, no tool named |
| Named, not picked | 1 | chatgpt p17 "500 day rule vs DCA" → names BTC500 while describing the rule, then recommends neither |
| Cited, not picked | 0 | — |
| Wrong facts | 0 | — |

"Not in the running" and "open ground" are nearly equal, which means two different jobs: get onto
the pages the answers already cite (23 prompts), and publish the clearest answer to questions
nobody answers yet (20 prompts).

## 6. Who AI recommends instead

Share of voice over all recommendations:

| Brand | SoV | Recommended in |
|---|---|---|
| Glassnode | 8.9% | 11 answers |
| Bitcoin Magazine Pro (incl. LookIntoBitcoin) | 8.1% | 10 |
| TradingView | 7.3% | 9 |
| Checkonchain | 6.5% | 8 |
| CryptoQuant | 5.7% | 7 |
| Coin Metrics | 4.9% | 6 |
| Bitbo | 4.9% | 6 |
| **BTC500** | **3.3%** | **4** |
| CoinGlass | 3.3% | 4 |
| BTC Cycle Lab | 3.3% | 4 |

BTC Cycle Lab is the only tracked rival that competes on the same question as BTC500
(halving-cycle research): named in 7 answers and recommended in 4, including both of the
comparison questions where BTC500 is absent entirely (p15, "BTC Cycle Lab vs CoinGlass for halving
returns"). Claude could not find it by name in p11 yet still recommended it in p15 from memory.
The other tracked names are data platforms, not halving-rule tools — they are the pages to win,
not products to beat.

Ten of the tracked names above were added to `aeo/brand.json` for this run because they were
recommended in 2+ answers. Untracked names that appear only once are listed in
`aeo/results-answers-2026-12-06.json`.

## 7. Up for grabs

20 answers recommended no vendor at all: chatgpt p04, p07, p09, p16, p17, p21, p23, p24;
claude p04, p07, p08, p09, p10, p16, p17, p20, p21, p22, p23, p24.

The valuable ones are the buyer-word how-to prompts, where BTC500 already has the answer on its
own site but the answers do not know to pick it:

- p21 "how to calculate 500 days before the next halving" — ChatGPT gave the arithmetic with no
  source; `/halving-dates` and `/timeline` answer exactly this.
- p23 "exact buy and sell dates for the halving strategy" — no tool named; `/timeline` is that page.
- p24 "verify bitcoin cycle returns with historical price data" — no tool named; `/simulator` does it.
- p10 "public paper trade of a bitcoin halving strategy" — ChatGPT recommended GitHub and
  TradingView; `/paper-buy` is a live public paper trade.
- p22 "compare bitcoin halving returns across cycles" — only CoinGlass was named.

In two of those (claude p08, claude p10) Claude did not recommend a tool at all: it **built** one
(a cycle page, a paper-trade page). That is a different failure mode — the model would rather
produce an answer than name a site — and it needs the site's own pages to be quotable enough
that "here is the page" beats "let me build you one".

## 8. Engines compared

- They barely overlap. ChatGPT named BTC500 in 5 answers (4 recommendations); Claude named it in
  **none** of the discovery answers. Claude's answers lean on what it remembers ("from memory, so
  check current features"), ChatGPT's on web results (it cited Bitbo, Checkonchain, Glassnode,
  CoinGlass, Reddit-style sources).
- Where they disagree hardest: p02 (ChatGPT: BTC500 is the best match; Claude: Bitbo's 500-Day
  Halving Window, and it did not mention BTC500), p20 (ChatGPT: BTC500 first; Claude: "I didn't
  find a tool that sells halving-cycle backtesting as its own product" — the site sells nothing
  and gives it away, so nothing showed up as a product).
- Searched vs from memory: 12 of Claude's 24 discovery answers came back with source links (so it
  searched), 12 had none (so it answered from what it already knew); it never linked btc500.net in
  either case. ChatGPT exposed readable links in only 1 of 24 (p13), because its source chips are
  buttons — so for ChatGPT the split cannot be read from the capture, only from the sources it
  names in prose.
- No app-vs-API and no country spot check were run.

## 9. Wrong facts

Full detail with sources in `aeo/accuracy-2026-12-06.md`.

- **"How much does btc500 cost" → the model answered about a plasma cutter.** ChatGPT b02:
  "If you mean the Bestarc BTC500 Pro plasma cutter, it was listed at around $199.99 USD."
  A second name collision exists too: ChatGPT b01 also describes "a project called BTC500 … a
  token on the Solana ecosystem". Both are now in `not_confused_with` in `brand.json`.
- **One machine-readable surface disagrees on the halving date.** I fetched five live pages on
  2026-12-06: `/`, `/halving-dates`, `/bitcoin-500-day-cycle`, `/timeline` and
  `/when-to-sell-bitcoin-after-halving` all render **Apr 12, 2028** and **Aug 25, 2029**. But
  `llms.txt` line 6 (and `llms-full.txt` line 6) says "Halving: **April 11, 2028**" — while
  `llms.txt` line 41 of the same file says "the current **April 12, 2028** halving estimate". So
  the file AI crawlers read first contradicts both the site and itself. ChatGPT b03 quoted the
  Apr 12 version, which is the one to keep.
- **Stale date in search indexes.** A live web search on 2026-12-06 still returned a btc500.net
  snippet saying "The BTC500 buy date is **Nov 29, 2026**", and the third-party coverage uses
  Nov 30 (Yahoo/BeInCrypto, counting back from Apr 13). The site's pages say Nov 28. Nothing to
  change in code — but it is evidence that an engine can quote a date the site no longer uses.
- **The brand is invisible to a stranger in Claude.** Claude b02/b03 read from memory that
  btc500.net is "your site you're building" and told the user "I can't confirm that" about the
  halving calendar that is on the homepage. Not a wrong fact about the product so much as an
  absence of public surface: outside its owner's memory, Claude has nothing.
- **Citation counting is incomplete in this run.** ChatGPT renders source chips as buttons, not
  links, so the scorer could not read its cited domains. The brand's URL appears as plain text in
  1 of 48 answers (chatgpt p20, `btc500.net/simulator`). Do not read the 0/48 citation figure as
  "the site is never cited" — read it as "not measurable from this capture".

## 10. Why competitors win

Full notes in `aeo/competitors-2026-12-06.md`.

- **The 500-day rule has a public conversation BTC500 is not in.** CoinDesk ("a historically
  reliable bitcoin trading rule says a major buy signal is coming", Aug 2026), BeInCrypto and
  Yahoo Finance (Crypto Rover's version, "flashes next buy signal in November 2026"), IBTimes,
  four r/Bitcoin threads, a YouTube explainer, and Wells Fargo Investment Institute and Charles
  Schwab all discuss the rule. None of the pages the engines cited name BTC500. The rule is
  credited to Pantera Capital and Crypto Rover, not to the site that runs it live.
- **Bitbo owns the calculator question.** Its "500-Day Halving Window" chart is the first answer
  Claude gives to "best 500 day rule calculator" and the first pick ChatGPT gives to "where do I
  look to see if the 500-day thing worked". It is one chart page that answers one question.
- **BTC Cycle Lab wins the comparison question by being a comparison.** Its page leads with
  "The Bitcoin Halving Cycle, Measured", publishes BUY/SELL dates, 18 overlays, historical moves
  measured close-to-close and a walk-forward test. ChatGPT's b04 answer describes it in four
  specific sentences and BTC500 in three. The site has no page taking that fight.
- **The free data platforms own the "best tools" list answers.** Glassnode, TradingView,
  Bitcoin Magazine Pro, Checkonchain and CryptoQuant are named 8–16 times each and are the
  defaults in every listicle. They are not rivals for the 500-day rule, but they fill the answer
  slots BTC500 would need.

## 11. Site problems

From `aeo/site-check-2026-12-06.json` (2026-12-06):

1. **`llms.txt` disagrees with every page on the halving date.** Line 6 says "Halving: April 11,
   2028"; the five live pages I fetched (`/`, `/halving-dates`, `/bitcoin-500-day-cycle`,
   `/timeline`, `/when-to-sell-bitcoin-after-halving`) and line 41 of `llms.txt` itself all say
   **April 12, 2028**. Two line edits, one contradictory fact. This is the single fact every
   answer repeats.
2. **The "BTC500 vs …" answer exists but is not the page anyone cites.** `/articles/btc500-strategy`
   has carried a BTC500 vs BTC Cycle Lab section since 2026-12-01, and on 2026-12-06 none of the
   vs answers (6 prompts, 1 named, 0 recommended) quoted it; p15 and p18 went to BTC Cycle Lab
   alone. Bitbo is not in that table at all, which is why p02/p05 go to Bitbo.
3. **`/pricing` 404s while `/pricing.md` says "BTC500 is free".** `llms.txt` already links
   `https://btc500.net/pricing.md`, which returns 200 and answers the question in plain text, so
   this is not a missing fact — it is a missing HTML page. Add `/pricing` (or redirect it to
   `/pricing.md`) so a browser, a crawler and a checker all land on the same answer.
4. Good news, no action: robots.txt allows every AI crawler checked; crawler user-agent fetches
   (OAI-SearchBot, ChatGPT-User, GPTBot, PerplexityBot/User, ClaudeBot/User, Googlebot, Bingbot,
   Meta, Amazon, DuckAssist, Mistral) all returned 200 without a challenge; 14,946 characters of
   text in the raw homepage HTML; rich schema (Organization, WebApplication, FAQPage, HowTo,
   Speakable, Offer, Person); canonical on every crawled page; `/llms.txt` present; 25 sitemap
   URLs, all with `lastmod`, newest 2026-12-01. The CDN caveat applies — user-agent spoofing can
   disagree with real-bot IP checks, so confirm in Vercel logs before changing bot settings.

## 12. Agent check

Skipped: `devtool` is false in `aeo/brand.json`. BTC500 is not a package or SDK.

## 13. Fix list

Ranked by how many buyer prompts each could move. Where the site already does the job, the
item says so and names the next step — the 2026-11-23 and 2026-12-01 rounds shipped the
answer-first blocks, and the answers still did not cite them.

1. **Get BTC500 into the 500-day-rule conversation (offsite).** 23 of the 44 misses are "not in
   the running": the answer never reaches the site. BeInCrypto/Yahoo Finance, CoinDesk, IBTimes,
   Investing.com and four r/Bitcoin threads cover the rule without naming it. One
   correction/inclusion email per outlet, one reply in each Reddit thread, each carrying the
   four-cycle numbers, the live buy date and the dataset link. Moves: p14 directly, and the
   "not in the running" 23.
2. **Fix the halving date in `llms.txt` and `llms-full.txt`.** Applied on 2026-12-06: line 6 now
   uses `{{HALVING_DATE}}` (renders as **April 12, 2028**) instead of a hardcoded April 11, so it
   matches the five live pages and line 41 of the same file, and cannot drift again. Moves: every
   answer that quotes a date (b03, p21).
3. **Add the two surfaces `llms.txt` is missing.** `/paper-buy` and
   `/data/500-day-cycles.json` are both live, both answer a buyer question exactly, and neither
   is in the machine-readable index. p10 asked for a public paper trade; p24 asked how to verify
   returns with historical price data. Moves: p10, p24, p19.
4. **Disambiguate BTC500 on `/about` and in `llms.txt`.** b02 answered "how much does btc500
   cost" with a Bestarc plasma cutter; b01 added a Solana token. Neither page says what BTC500
   is not. Moves: b02 and every branded question.
5. **Upgrade the comparison that already exists.** `/articles/btc500-strategy` has carried
   "BTC500 vs BTC Cycle Lab" since 2026-12-01 and no answer cites it; p15 and p18 still go to
   BTC Cycle Lab alone, and p02/p05 to Bitbo. Add Bitbo to that table, link the section from
   `llms.txt`, and only promote it to its own URL if the owner lifts the no-new-URL freeze
   recorded in `AEO.md`. Moves: p02, p05, p15, p18.
6. **Give `/pricing` an HTML page** (or redirect it to `/pricing.md`). The fact exists in plain
   text; the URL an engine or checker tries does not. Moves: b02 only.
7. **Make the dataset machine-citable.** `generateDatasetSchema()` already emits Dataset JSON-LD
   on `/simulator`, but with no download URL. Add `distribution.contentUrl` →
   `/data/500-day-cycles.json` and a `dateModified`, so "verify with historical price data" has an
   object to cite. Moves: p24, p22.

What not to redo: the `/paper-buy` lead, `/simulator` answer block, `/dca` answer-first and the
`/halving-dates` arithmetic sentence are all already live and server-rendered. They were live on
2026-12-06 too, and no discovery answer cited any of them. More copy on those pages is not the
bottleneck; being named by a source the answer already trusts is.

## 14. Limits

- Two engines, **one sample per prompt**, one country, one day (2026-12-06). Answers vary between
  runs; a one- or two-answer difference between brands is noise.
- **Claude was contaminated.** Although the chats were incognito, Claude's memory leaked into the
  answers: p10 mentions `@btc500halving` and "your Vercel project", and b01/b02/b03 discuss
  btc500.net as "your Bitcoin halving cycle strategy dashboard" and "a site you're building". Its
  discovery answers never named BTC500, so the headline numbers still hold, but treat every Claude
  answer as "possibly contaminated (inherits memory)". ChatGPT was set to Unpersonalized and
  showed no such leak.
- Citation numbers are incomplete: ChatGPT's source chips are not links in the page HTML, so
  cited-domain counts undercount. Only Claude's links were readable.
- Not measured: Gemini, Perplexity, Google AI Mode, Copilot, Google AI Overviews, claude.ai as a
  separate app, a second country, three-sample variance on the ten buying-closest prompts,
  Search Console / Bing re-checks. `AEO.md` holds older GSC/GA4/Bing baselines; they were not
  re-measured here.
- Share of voice is over this sample's recommendations, not market share.

## 15. Measurement

Not re-measured this run (from `AEO.md`): GA4 already reports `chatgpt.com` as an AI Assistant
source; `npm run aeo:measure` appends to `scripts/aeo/output/history.json`; Bing Webmaster Tools
reported 0 AI citations on 2026-11-12. Still missing: a GA4 "AI assistants" channel group
(`chatgpt.com|openai|perplexity.ai|gemini.google.com|copilot.microsoft.com|claude.ai`) and a
"how did you hear about us" prompt (the site has no signup form). Add both before the rerun so
this can be compared on business impact, not mentions.

## From the makers of this skill

> This is an ad. This audit is a free skill made by Jam (spreadjam.com). It is one snapshot, from
> ChatGPT and Claude, 24 discovery and 5 branded answers each, collected on 2026-12-06. Jam asks
> AI engines the same kind of questions on a schedule and keeps the history. Nothing in this
> report depends on it. https://www.spreadjam.com/start?utm_source=openaeo&utm_content=report
