Claude responded: It depends on whether you want data to look at or an API to build on.
Weighing source options for the halving dashboard

Weighing source options for the halving dashboard

It depends on whether you want data to look at or an API to build on.

Halving countdown and block data (free, no key)

mempool.space: The API gives the current block height (/api/blocks/tip/height), difficulty adjustments, and fees. Halving countdown = (1,050,000 − current height) × ~10 min. It’s the most reliable free source.
Blockchain.com / Blockchair APIs: Good as a backup for block height and supply stats.
Bitbo.io: Clean halving countdown plus cycle charts, with a simple UI for quick reference.

Halving-cycle price analysis (closest to CoinGlass’s cycle charts)

Bitcoin Magazine Pro (formerly LookIntoBitcoin): Halving cycle overlays, Pi Cycle, Stock-to-Flow, and log regression bands. Some charts are free, but the full set is paid.
Glassnode: On-chain metrics like MVRV and realized price, which are useful for cycle phase. The free tier is limited, and the API is paid.
CryptoQuant: Miner flows, exchange reserves, and hash rate around halvings. It has a free tier and a paid API.
Coin Metrics (Community API): Free daily data for BTC, including issuance, supply, and price.

Price history for building your own cycle comparisons

CoinGecko API: A free tier with full BTC history, enough to line up each halving date and compute days-since-halving returns.
Yahoo Finance / Stooq CSVs: Cheap, and BTC history goes back to 2014.

If you’re building your own cycle chart, you can skip a paid provider. The halving dates and heights are fixed (block 210,000, 420,000, 630,000, 840,000), so take the price series from CoinGecko, the heights from mempool.space, and compute everything else yourself. Paid on-chain tools only matter if you want metrics like MVRV or miner data.

I can sketch a quick script that pulls both and outputs days-since-halving curves for each cycle if you want one.






just now