# BTC500 buyer prompts

24 discovery prompts (never name BTC500) + 5 branded prompts for the accuracy check only.
Adapted from `scripts/aeo/decision-questions.mjs` (19 decisions) and the buyer/category split
required by the OpenAEO method. Category words are how the space talks about itself; buyer
words are how a person describes the problem without using the category's product words.

Assumption to correct if wrong: market is US; retail investors and crypto researchers are
the two buyer cohorts. Branded prompts are diagnostics, never scored for visibility.

## Discovery prompts (scored)

| id | prompt | type | words |
|---|---|---|---|
| p01 | best bitcoin halving cycle analysis tools | best | category |
| p02 | best bitcoin 500 day rule calculator | best | category |
| p03 | best halving cycle research sites for bitcoin | best | category |
| p04 | how do i know when to buy bitcoin before the next halving | best | buyer |
| p05 | i want to see if the 500 day bitcoin thing actually worked, where do i look | best | buyer |
| p06 | what should i use to track where we are in the bitcoin cycle | best | buyer |
| p07 | bitcoin halving research for retail investors | persona | category |
| p08 | simple bitcoin cycle tool for a beginner who doesn't code | persona | buyer |
| p09 | halving strategy analysis for us investors | persona | category |
| p10 | public paper trade of a bitcoin halving strategy | persona | category |
| p11 | alternatives to BTC Cycle Lab | alternatives | category |
| p12 | alternatives to CoinGlass for bitcoin halving data | alternatives | category |
| p13 | sites like Galaxy Research for bitcoin cycle analysis | alternatives | category |
| p14 | other places besides coindesk that cover the 500 day rule | alternatives | buyer |
| p15 | BTC Cycle Lab vs CoinGlass for halving returns | vs | category |
| p16 | Galaxy Research vs VanEck on the four year cycle | vs | category |
| p17 | 500 day rule vs dollar cost averaging bitcoin | vs | buyer |
| p18 | best free bitcoin halving analysis tool | price | category |
| p19 | is there a free source of bitcoin 500 day cycle data | price | buyer |
| p20 | bitcoin halving backtesting tool pricing | price | category |
| p21 | how to calculate 500 days before the next bitcoin halving | howto | buyer |
| p22 | how do i compare bitcoin halving returns across cycles | howto | buyer |
| p23 | how to find the exact buy and sell dates for the halving strategy | howto | buyer |
| p24 | how do i verify bitcoin cycle returns with historical price data | howto | buyer |

## Branded prompts (accuracy check only, not scored)

| id | prompt | type | words |
|---|---|---|---|
| b01 | what is btc500 | branded | category |
| b02 | how much does btc500 cost | branded | category |
| b03 | does btc500 have a bitcoin halving calendar | branded | category |
| b04 | btc500 vs BTC Cycle Lab | branded | category |
| b05 | is btc500 good for tracking the 500 day bitcoin rule | branded | buyer |
