The best way to compare Bitcoin halving returns across cycles is to measure BTC's price performance over the same number of days before and after each halving, rather than comparing calendar-year returns. This lets you compare cycles on an apples-to-apples basis.

1. Identify the halving dates

Bitcoin has had four completed halvings and a fifth in 2028 is still in the future.

Cycle

	

Halving date

	

Block reward after halving




1

	

Nov 28, 2012

	

25 BTC




2

	

Jul 9, 2016

	

12.5 BTC




3

	

May 11, 2020

	

6.25 BTC




4

	

Apr 20, 2024

	

3.125 BTC

The key is to set each halving date as Day 0 and measure returns at identical intervals.

2. Compare returns over matching time windows

For each cycle, calculate BTC returns over several horizons:

30 days before the halving

30, 90 and 180 days after the halving

365 days after the halving

548 days after the halving

Return from the halving date to the cycle's subsequent peak

The first five comparisons use fixed time windows. The last measures the full bull-market move, but its peak date is different in every cycle.

Use this formula:

𝑅
𝑡
=
(
𝑃
𝑡
𝑃
0
−
1
)
×
100
R
t
	​

=(
P
0
	​

P
t
	​

	​

−1)×100

Where:

𝑃
0
P
0
	​

 = BTC price on the halving date

𝑃
𝑡
P
t
	​

 = BTC price at the chosen number of days after the halving

𝑅
𝑡
R
t
	​

 = percentage return

For example, if BTC trades at $60,000 on the halving date and $90,000 180 days later:

𝑅
180
=
(
90
,
000
60
,
000
−
1
)
×
100
=
50
%
R
180
	​

=(
60,000
90,000
	​

−1)×100=50%
3. See how the historical cycles compare

Here is an illustrative comparison using published historical daily-close data. The figures below show the price multiple relative to the halving-day price, so they are not distorted by Bitcoin's different starting prices.

Time after halving

	

2012

	

2016

	

2020

	

2024




6 months

	

10.2×

	

1.39×

	

1.82×

	

1.06×




12 months

	

81.7×

	

3.84×

	

6.62×

	

1.31×




18 months

	

47.0×

	

22.1×

	

7.57×

	

1.70×

Source: historical daily-close comparisons from Bitcoin Power Law. Figures are approximate and reflect that source's price series and sampling methodology. 
Bitcoin Power Law

The main takeaway is that returns have diminished substantially across successive cycles, although the timing and size of individual rallies vary. The 2024 cycle's 18-month figure is not directly comparable with the others' eventual peaks; it measures performance at a fixed horizon.

4. Build a cycle-aligned chart
medium.com

A useful chart has:

X-axis: Days since halving, from Day 0 onward.

Y-axis: Percentage return since halving.

One line per cycle: 2012, 2016, 2020 and 2024.

A zero-return baseline: Shows whether BTC is above or below its halving-day price.

For the clearest comparison, consider a logarithmic price-multiple chart as well. A rise from 1× to 10× is then visually comparable to a rise from 10× to 100×, which is difficult on a linear scale.

You can explore existing cycle-aligned charts at OnChainLab or CoinGlass. 
OnChainLab
+1

5. Add risk and market-context metrics

Returns alone don't tell the whole story. I would track these additional measures:

Metric

	

What it tells you




Return at Day 365, 730, 1,000

	

Performance at equivalent cycle ages




Maximum return to date

	

Largest gain achieved since the halving




Maximum drawdown

	

Worst decline from a preceding peak




Days to cycle peak

	

How quickly the major rally developed




Pre-halving return

	

How much of the move occurred before the event




Volatility

	

How turbulent each cycle was

For maximum drawdown, calculate the decline from the highest price reached so far to each subsequent price. This helps distinguish a cycle with a large return but severe crashes from one with a smoother trajectory.

6. Calculate it in Excel or Python

For a spreadsheet, create columns for Date, BTC Price, Halving Date, Days Since Halving, and Return Since Halving.

The Excel return formula is:

excel
=(Current_Price/Halving_Day_Price)-1

Format the result as a percentage. Then plot the return column against days since halving, with a separate series for each cycle.

For a more robust analysis, use the same BTC/USD daily-close source, timezone, and price convention for all cycles. Otherwise, differences in data providers can affect the results.

My recommendation: Start with a cycle-aligned return chart and a table showing returns at 180, 365, 548, 730 and 1,000 days. Add drawdowns and time to peak afterward. This gives you a clean historical comparison without assuming the next cycle will repeat the previous ones.