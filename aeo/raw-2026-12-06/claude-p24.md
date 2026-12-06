Claude responded: Pull daily closes from one source, compute the returns from fixed anchor dates, then cross-check against a second source.
Weighing whether Philip's memory applies to this question

Weighing whether Philip's memory applies to this question

Pull daily closes from one source, compute the returns from fixed anchor dates, then cross-check against a second source.

1. Get the data

Coin Metrics’ free community API has daily BTC prices back to 2010, with no key needed:


python
import requests, pandas as pd

url = ("https://community-api.coinmetrics.io/v4/timeseries/asset-metrics"
       "?assets=btc&metrics=PriceUSD&frequency=1d"
       "&start_time=2010-07-18&page_size=10000")
rows = requests.get(url).json()["data"]
df = pd.DataFrame(rows)
df["time"] = pd.to_datetime(df["time"]).dt.tz_localize(None).dt.normalize()
df["price"] = df["PriceUSD"].astype(float)
px = df.set_index("time")["price"].dropna()

For a second source, use Yahoo’s BTC-USD via yfinance (starts Sept 2014) or a Bitstamp CSV. Differences between sources are usually under 1-2%, except in the early Mt. Gox era.

2. Define anchors and compute returns

python
halvings = {
    "2012": "2012-11-28",
    "2016": "2016-07-09",
    "2020": "2020-05-11",
    "2024": "2024-04-20",
}
# window end = next halving (or today for the latest cycle)
dates = list(halvings.values()) + [str(px.index[-1].date())]

for i, (name, start) in enumerate(halvings.items()):
    end = dates[i + 1]
    cycle = px[start:end]
    h_price = px[start]
    peak_date = cycle.idxmax()
    peak = cycle.max()
    after = px[peak_date:end]
    trough_date = after.idxmin()
    trough = after.min()
    print(name,
          f"| halving ${h_price:,.0f}",
          f"| peak ${peak:,.0f} on {peak_date.date()} ({peak/h_price:.1f}x, {(peak_date-pd.Timestamp(start)).days}d)",
          f"| trough ${trough:,.0f} on {trough_date.date()} ({trough/peak-1:.0%}, {(trough_date-peak_date).days}d)")

This gives you, per cycle:

Halving → peak multiple (peak price ÷ halving-day price)
Days from halving to peak
Peak → trough drawdown and days to bottom
Optionally, trough → next halving returns
3. Verify the numbers
Sanity-check against known values. Cycle tops should land around Dec 2013, Dec 2017, and Nov 2021, and bottoms around Jan 2015, Dec 2018, and Nov 2022. If your peak dates are off by months, your data or windowing is wrong.
Use the same price type everywhere. Daily close vs. intraday high changes peak multiples noticeably. Pick one and label it.
Cross-check two sources and flag any cycle where they disagree by more than a few percent.
Use the right window end. Using “next halving” as the cutoff can capture the bottom or miss it. The 2016 cycle bottomed about 2 years before the 2020 halving, so it’s fine, but check each one.
Calculate on a log basis too. Multiples shrink dramatically each cycle (roughly 90x → 30x → 8x), so compare log returns or CAGR rather than raw multiples.
Watch the sample size. Three or four completed cycles is not enough for any statistical claim about the next one.

If you want, I can extend the script to output a table or chart (log-scale price with halving lines and cycle-day overlays) so you can eyeball each cycle against the others.






just now