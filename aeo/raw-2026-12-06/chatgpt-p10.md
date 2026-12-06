A public paper-trading experiment for a Bitcoin halving strategy is a way to test a rules-based BTC investment strategy with simulated money, publishing every trade so other people can follow the results without risking real capital.

The key is to make the strategy rules public before trading, record every entry and exit, and compare performance against simply holding Bitcoin.

1. The strategy: Bitcoin halving cycle

Bitcoin halvings reduce the block subsidy approximately every four years. A common investment thesis is that the reduction in new BTC issuance can contribute to a supply-demand imbalance, potentially supporting prices over a longer period. However, the effect is not guaranteed, and markets may price in the halving well in advance.

The most recent halving occurred in April 2024. The next is expected around 2028, depending on block production.

Since the next halving is still ahead, you could run a public forward-looking experiment now, while also backtesting earlier cycles.

2. A public strategy you could launch

I would start with a simple, long-only strategy and publish its rules before the first trade.

BTC Halving Cycle v1.0
Paper only

Starting capital

$10,000

Target event

2028 halving

Trading instrument

BTC/USD spot

Leverage

None

Proposed rules

Start with $10,000 in simulated cash.

Evaluate BTC once per week, using the same published daily-close data source.

Buy BTC in equal installments when the weekly closing price is above its 200-day moving average.

Hold cash when the condition is not met; do not borrow or use leverage.

Exit the BTC position if the weekly close falls below the 200-day moving average.

Record simulated fees and slippage on every trade.

Freeze the rules for the initial test; publish any later changes as a new version.

This is an experimental rule set, not a proven profitable strategy. The moving-average filter may reduce some drawdowns but can also cause late entries, whipsaws and missed gains.

3. Where to publish the paper trades

Option A — Public, auditable experiment

Use a public GitHub repository with a CSV trade ledger, strategy rules, daily equity snapshots and a changelog. This is the strongest option if your goal is to demonstrate a transparent track record.

Best for independent verification and a long-running public experiment.

Option B — Chart-based paper trading

TradingView offers a paper-trading environment. You can practise entries and exits on charts, then publish the ledger separately.

Best for manual trading and visual monitoring.

Open TradingView

Option C — Crypto paper-trading tools

Daily Edge offers paper-trading and portfolio-tracking features. Check its current sharing and export capabilities if you want an externally verifiable record.

Open Daily Edge

4. What the public ledger should show

Metric

	

What to publish




Starting equity

	

$10,000 simulated




Open position

	

BTC quantity and average entry




Cash remaining

	

Uninvested simulated cash




Realized P&L

	

Profit/loss from closed trades




Unrealized P&L

	

Profit/loss on open positions




Total return

	

Net portfolio return after costs




Maximum drawdown

	

Largest peak-to-trough decline




Benchmark

	

BTC buy-and-hold return




Audit trail

	

Timestamped trades and rule changes

Use the same starting capital and dates for the strategy and the benchmark. A public ledger should distinguish actual simulated fills from hypothetical backtest results.

For context, Bitcoin's next halving is currently estimated for April 2028, but the date depends on block production. 
Bitcoin
+1

5. Let's configure your experiment

What is the main goal?

Build a public, verifiable trading track record
Test whether the halving strategy is profitable
Publish trades and build an audience or community
Automate a paper-trading bot

Trading approach

Buy and hold around the halving cycle
Rules-based strategy using indicators
Dollar-cost averaging into BTC
Combine cycle timing with technical indicators

Simulated starting capital (USD)

$1,000
$10,000
$100,000

Performance comparison

Compare against BTC buy-and-hold
Compare against buy-and-hold and cash
Build my paper-trading experiment