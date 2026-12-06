Claude responded: Yes, several.
Choosing a free CoinGecko API for price history

Choosing a free CoinGecko API for price history

Yes, several. These are the ones I’d use, depending on how far back you need to go:

Best overall: CoinMetrics Community API. It’s free with no key, has daily BTC price data back to 2010, and also has on-chain metrics (hash rate, active addresses, realized cap). Query https://community-api.coinmetrics.io/v4/timeseries/asset-metrics?assets=btc&metrics=PriceUSD&frequency=1d&start_time=2012-11-28. This is the only free source here that covers all four halving cycles (2012, 2016, 2020, 2024) cleanly.

Other free options:

Yahoo Finance (BTC-USD) has daily data from Sept 2014 and no key is needed. You can use yfinance in Python or download the CSV. It misses the 2012 halving.
Bitstamp public API / CSV dumps have OHLC from 2011, so they cover the 2012 halving. They’re a good gap-filler if you want an exchange-sourced price.
FRED (CBBTCUSD) is Coinbase daily close from Dec 2014, free with a key, and clean and stable.
Binance public klines have 1d candles from Aug 2017, with no key and generous limits. They’re good for recent cycle data.
Kaggle has bulk historical BTC datasets if you’d rather download a CSV once than call an API.

Caveat on CoinGecko: The free tier now limits historical data to roughly the past year, so it won’t work for full-cycle comparisons. Check their current limits before relying on it.

How to build the 500-day view: Halving dates are 2012-11-28, 2016-07-09, 2020-05-11, and 2024-04-19/20. For each cycle, take the daily close from day 0 to day 500, then normalize it to the halving-day price (price ÷ halving-day price) so the cycles overlay on one chart. Pull CoinMetrics once, cache it as JSON or CSV, and refresh daily with a small cron job instead of hitting the API on every page load.

If you tell me whether you’re doing this in Python or JS/Next.js, I can write the fetch-and-normalize code.






just now