Claude responded: The search results were thin, so this mixes what I found with what I know.
Checking the search results for sources
Searched the web

Searched the web

The search results were thin, so this mixes what I found with what I know. Free-tier limits change often, so check each one before relying on it.

Best overall: TradingView (free plan)

It has a public library of halving indicators, including a halving timer and a Power-Law + halving + Wyckoff cycle model on the weekly and monthly charts.
You can overlay them on BTC price and compare each cycle from its halving date.
The free plan limits how many indicators you can stack per chart.

Best for cycle-vs-cycle comparison: btc-cycles (open-source Python)

It’s a free PyPI package that pulls BTC price, computes cycle metrics (ATH, cycle progress, cycle lows) from past halving dates, and draws a polar chart. The author also publishes a daily-updated chart.
Its default data source needs no API key. The paid CoinMarketCap and CryptoCompare sources are optional.
It suits you if you want to run your own analysis or build on it.

From memory, so verify these:

Bitcoin Magazine Pro (formerly LookIntoBitcoin): its cycle charts, such as Pi Cycle, Stock-to-Flow and the Halving Cycle overlay, are the best known. I believe only some of them are free.
Glassnode (free tier): on-chain metrics like MVRV and SOPR, which help show where in the cycle you are. The free tier is limited and mostly daily-resolution.
mempool.space: an accurate block-height-based halving countdown, free.

For visual cycle overlays, use TradingView. For custom analysis or your own dashboards, use btc-cycles with a free price API.

Are you after a chart to look at, or data you can pipe into your own tool? That decides whether TradingView or the Python route is better.






just now