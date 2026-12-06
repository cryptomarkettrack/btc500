Claude responded: Use a handful of indicators rather than any single one.
Weighing whether to search for current tools

Weighing whether to search for current tools

Use a handful of indicators rather than any single one.

Core indicators

MVRV Z-Score: shows whether price is far above or below “fair value” (realized value). Historically, tops are in the red zone and bottoms in the green.
Realized price and the 200-week moving average: these have acted as cycle floors. Price near or below them has marked the late-bear-market accumulation zone.
Mayer Multiple (price ÷ 200-day MA): above ~2.4 has meant overheated, below ~0.8 has meant deep value.
NUPL (net unrealized profit/loss): maps sentiment from capitulation to euphoria.
Pi Cycle Top: the 111-day MA crossing above 2× the 350-day MA. It has called past tops within days, but it’s a late signal.
Days since halving and drawdown from ATH: the simplest way to compare each cycle on a common timeline.

Where to view them

Free: Bitcoin Magazine Pro (formerly LookIntoBitcoin), CheckOnChain, and the free tier of Glassnode. For CoinGlass, look at funding rates and open interest to gauge leverage.
Paid: Glassnode (best data depth, API access) and CryptoQuant.
Cycle overlay charts: Blockchain Center’s “Bitcoin cycles” charts and TradingView’s built-in indicators (search “MVRV,” “Pi Cycle,” “Mayer Multiple”).

To automate it

Pull price history from CoinGecko or Blockchain.com’s charts API, both free.
Compute the 200-day MA, 200-week MA, Mayer Multiple, Pi Cycle, and days-since-halving yourself.
Use Glassnode’s API only for the on-chain metrics (MVRV, NUPL, realized price), since those can’t be derived from price alone.
Send an alert when a metric crosses a threshold, such as Mayer Multiple below 1 or MVRV Z above 6.

If you only watch two, make them MVRV Z-Score and price vs. the 200-week MA, since they cover both overheated and undervalued conditions. Note that each cycle has had lower highs on most of these indicators, so treat historical thresholds as zones rather than exact triggers.

I can lay out a simple dashboard spec with exact formulas and API endpoints if you’d like.






just now