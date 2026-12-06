Claude responded: The most reliable method is to measure the days between each past halving and each cycle low and high, then project the median offsets onto the next halving da…
Estimating cycle timing from past halvings.
Recalled 2 memories

Recalled 2 memories

The most reliable method is to measure the days between each past halving and each cycle low and high, then project the median offsets onto the next halving date.

Step 1: Anchor on the halving dates

Halving	Date
2nd	Jul 9, 2016
3rd	May 11, 2020
4th	Apr 20, 2024
5th (block 1,050,000)	~Apr 2028, estimated

The next date is only an estimate until it’s near. Re-estimate it from the live block height and average block time (mempool.space API: /api/blocks/tip/height) at least every few months.

Step 2: Measure the offsets

These figures are from memory, so verify them against daily closes.

Cycle	Bottom → next halving	Halving → top
2015–2016	Jan 14, 2015 → ~542 days before	~Dec 17, 2017: ~526 days after
2018–2020	Dec 15, 2018 → ~513 days before	~Nov 10, 2021: ~548 days after
2022–2024	Nov 21, 2022 → ~516 days before	~Oct 6, 2025: ~534 days after
Buy window: bottoms landed about 510–540 days before the halving.
Sell window: tops landed about 525–550 days after it.

Step 3: Project forward

Subtract and add those offsets from the next halving date. With ~Apr 2028 as the halving, the buy window comes out around late 2026, which is now. The sell window comes out around Sep–Oct 2029.

Step 4: Compute it in code


python
import pandas as pd
from datetime import timedelta

halvings = pd.to_datetime(["2016-07-09","2020-05-11","2024-04-20"])
lows  = pd.to_datetime(["2015-01-14","2018-12-15","2022-11-21"])
highs = pd.to_datetime(["2017-12-17","2021-11-10","2025-10-06"])

buy_off  = [(h - l).days for h, l in zip(halvings, lows)]    # days before halving
sell_off = [(t - h).days for h, t in zip(halvings, highs)]   # days after halving

next_halving = pd.Timestamp("2028-04-20")  # replace with live estimate
buy  = next_halving - timedelta(days=int(pd.Series(buy_off).median()))
sell = next_halving + timedelta(days=int(pd.Series(sell_off).median()))
print(buy_off, sell_off, buy.date(), sell.date())

For the exact low and high dates, pull daily closes from CoinGecko or your BitView API and take idxmin() and idxmax() inside each cycle window, rather than using the headline wicks.

Step 5: Turn the window into a rule

With only three cycles, the buy and sell dates are windows of roughly ±30 days, not exact days. Two ways to make them actionable:

DCA across the window: split the buy into 6–8 weekly entries and the sell into the same number of exits.
Confirm with on-chain signals: only treat a date as valid if indicators such as MVRV, Puell Multiple or NUPL agree with the cycle position.

Cycles have been getting longer and less regular, so three data points can’t guarantee this repeats. This is a historical pattern, not financial advice.






just now