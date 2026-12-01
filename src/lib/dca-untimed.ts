/**
 * Untimed dollar-cost-averaging baseline vs the BTC500 timing rule.
 *
 * Honest comparison, no invented numbers:
 *  - same total `amount` invested in both legs;
 *  - untimed DCA buys `amount / daysUsed` into BTC **every day** across the
 *    full T-500 -> T+499 span, then sells everything at the T+500 close;
 *  - `daysUsed` is the number of buy days that actually have a usable price;
 *    when days are missing the per-day stake is rescaled so the SAME total is
 *    still invested, and the gap is disclosed (never silently treated as 0);
 *  - a cycle yields `null` if there is no usable T+500 sell price or no usable
 *    buy day; missing data is not treated as a loss or a win;
 *  - BTC500 leg: lump-sum `amount` at the T-500 close, sold at T+500;
 *  - no fees, taxes or slippage; four completed windows is a small sample;
 *    past performance does not guarantee future results; not financial advice.
 */

export interface UntimedDcaCycle {
  label: string;
  /** Daily USD close from buyDate (T-500) .. sellDate (T+500) inclusive. */
  windowPrices: (number | null)[];
  /** Buy/sell span in days (windowPrices.length - 1). */
  spanDays: number;
}

export interface UntimedDcaCycleResult {
  label: string;
  /** BTC500 timing: lump sum at T-500 -> T+500. */
  ruleMultiple: number | null;
  ruleReturn: number | null;
  /** Untimed DCA across T-500..T+499 -> T+500. */
  dcaMultiple: number | null;
  dcaReturn: number | null;
  /** Buy days with a usable price actually used. */
  daysUsed: number;
  /** Buy days in the span (denominator before rescaling). */
  daysAvailable: number;
  /** Sell price at T+500. */
  sellPrice: number | null;
  /** "rule" | "dca" | "tie" | null */
  winner: string | null;
}

function usable(p: number | null | undefined): p is number {
  return typeof p === "number" && Number.isFinite(p) && p > 0;
}

/** Per-cycle untimed-DCA vs BTC500-timing result. `ruleBuyPrice` = T-500 close. */
export function computeUntimedDcaCycle(
  cycle: UntimedDcaCycle,
  ruleBuyPrice: number | null,
  amount: number,
): UntimedDcaCycleResult {
  const sellPrice = usable(cycle.windowPrices[cycle.spanDays])
    ? (cycle.windowPrices[cycle.spanDays] as number)
    : null;

  // Untimed DCA buys on every day in T-500 .. T+499; sells at T+500.
  const buyDays = cycle.windowPrices.slice(0, cycle.spanDays);
  const daysAvailable = buyDays.length;
  const validBuyPrices = buyDays.filter(usable);
  const daysUsed = validBuyPrices.length;

  let dcaMultiple: number | null = null;
  let dcaReturn: number | null = null;
  if (sellPrice !== null && daysUsed > 0 && amount > 0) {
    // Same total invested; rescale per-day stake across days that have data.
    const perDay = amount / daysUsed;
    const btc = validBuyPrices.reduce((sum, p) => sum + perDay / p, 0);
    const finalValue = btc * sellPrice;
    dcaMultiple = finalValue / amount;
    dcaReturn = finalValue - amount;
  }

  let ruleMultiple: number | null = null;
  let ruleReturn: number | null = null;
  if (usable(ruleBuyPrice) && sellPrice !== null && amount > 0) {
    ruleMultiple = sellPrice / ruleBuyPrice;
    ruleReturn = amount * ruleMultiple - amount;
  }

  let winner: string | null = null;
  if (ruleReturn !== null && dcaReturn !== null) {
    if (ruleReturn > dcaReturn) winner = "rule";
    else if (dcaReturn > ruleReturn) winner = "dca";
    else winner = "tie";
  }

  return {
    label: cycle.label,
    ruleMultiple,
    ruleReturn,
    dcaMultiple,
    dcaReturn,
    daysUsed,
    daysAvailable,
    sellPrice,
    winner,
  };
}

export interface UntimedDcaTotals {
  ruleTotalReturn: number | null;
  dcaTotalReturn: number | null;
  ruleBetterCount: number;
  dcaBetterCount: number;
  tieCount: number;
  scoredWindows: number;
}

export function computeUntimedDcaTotals(results: UntimedDcaCycleResult[]): UntimedDcaTotals {
  const scored = results.filter((r) => r.ruleReturn !== null && r.dcaReturn !== null);
  const ruleTotal = scored.reduce((s, r) => s + (r.ruleReturn ?? 0), 0);
  const dcaTotal = scored.reduce((s, r) => s + (r.dcaReturn ?? 0), 0);
  return {
    ruleTotalReturn: scored.length ? ruleTotal : null,
    dcaTotalReturn: scored.length ? dcaTotal : null,
    ruleBetterCount: results.filter((r) => r.winner === "rule").length,
    dcaBetterCount: results.filter((r) => r.winner === "dca").length,
    tieCount: results.filter((r) => r.winner === "tie").length,
    scoredWindows: scored.length,
  };
}
