Claude responded: I built a public paper-trade page with the strategy rules, a tranche schedule, a ledger, and P&L against a buy-and-hold benchmark.
Read memory, searched the web, created a file

Read memory, searched the web, created a file

BTC Halving Paper Trade
Artifact
·Only you

I built a public paper-trade page with the strategy rules, a tranche schedule, a ledger, and P&L against a buy-and-hold benchmark. It’s published as a private artifact. You choose when to share the link.

I assumed the rules, so change them if they’re not what you had in mind:

Capital: $10,000 virtual, with 0.1% fees on every fill.
Buying: 8 equal monthly buys of $1,250, starting 7 Dec 2026, whatever the price.
Hold: through the next halving, which I estimated at April 2028.
Selling: 25% of the BTC held at halving +12, +14, +16 and +18 months. The last cycle peaks came about 13 to 18 months after a halving.
Benchmark: a $10,000 lump-sum buy at the price of your first fill.

The Dec 1 BTC price was about $61.2k, per Fortune, down from about $77.6k a month earlier. The Oct 2025 high was about $126k. Search results conflicted on today’s exact price, so the page has no price baked in. The ledger is empty until you log a fill.

Logging fills: after each execution, add a line like { id:'B1', date:'2026-12-07', price:61000 } to the FILLS array and republish. Tell me the fill and I’ll make the edit.

Mark price: the published page can’t pull live prices, so viewers type a mark price to revalue the book. If you want it live, it needs a different setup, such as a small API route on your Vercel project.

Integrity: a paper trade only counts if the history can be checked. Post each fill on @btc500halving or commit the file to a public repo, with the date, at the time you log it. Publish the rules before the first fill, as the page states.






just now