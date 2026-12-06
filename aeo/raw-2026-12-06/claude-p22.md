Claude responded: The standard method is to line the cycles up by days since halving and index each one to the halving-day price.
Checking whether to search for current data

Checking whether to search for current data

The standard method is to line the cycles up by days since halving and index each one to the halving-day price.

1. Define day 0
Use the halving date for each cycle:

Nov 28, 2012
Jul 9, 2016
May 11, 2020
Apr 20, 2024

2. Normalize prices
Divide each day’s close by the day-0 close, so every cycle starts at 1.0 (or 100). Plot on a log y-axis, because the cycles span several orders of magnitude and a linear axis flattens the early ones.

3. Align on days since halving
The x-axis runs from day -365 to day +1,460 or so. This puts all four cycles on one chart, so you can see where each peaked and bottomed relative to the halving.

4. Metrics to compute per cycle

ROI at fixed checkpoints: day 90, 180, 365, 540, 730
Peak ROI from halving-day price and the day it occurred
Days from halving to peak
Max drawdown from peak, and days from peak to bottom
ROI from the pre-halving baseline (for example, 180 days before), to show how much was priced in beforehand

5. Rough numbers to sanity-check your data

Cycle	Halving-day price	Approx. peak	Days to peak	Peak ROI
2012	~$12	~$1,150	~370	~90x
2016	~$650	~$19,700	~525	~30x
2020	~$8,700	~$69,000	~545	~8x
2024	~$64,000	~$126,000	~535	~2x

The pattern is diminishing returns per cycle, with the peak consistently landing about 12 to 18 months after the halving.

6. Pandas sketch


python
import pandas as pd

halvings = {"2012": "2012-11-28", "2016": "2016-07-09",
            "2020": "2020-05-11", "2024": "2024-04-20"}

# df: DatetimeIndex, 'close' column (daily BTC price)
out = {}
for name, date in halvings.items():
    d0 = pd.Timestamp(date)
    s = df.loc[d0 - pd.Timedelta(days=365): d0 + pd.Timedelta(days=1460), "close"]
    s.index = (s.index - d0).days          # days since halving
    out[name] = s / s.loc[0]               # index to halving-day = 1.0

cycles = pd.DataFrame(out)
peak_roi = cycles.max()
peak_day = cycles.idxmax()

Pitfalls

With n=4, any pattern is suggestive, not statistically strong.
Use one consistent price source across all cycles. Early-era data varies by exchange.
Pre-2013 volume was tiny, so the 2012 cycle isn’t really comparable to the others.
Anchoring on the halving-day price makes the early cycles look more extreme. Anchoring on the cycle low gives a different picture, so show both.

For data, CoinMetrics’ community API (PriceUSD) or CoinGecko’s historical endpoint both work.






just now