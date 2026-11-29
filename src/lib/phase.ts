import { WINDOW_DAYS, publishedBuyDate } from "./halvings.ts";

export type Phase = "wait-buy" | "wait-sell" | "done";

export interface CycleInfo {
  now: Date;
  nextHalving: Date;
  lastHalving: Date;
  buyDate: Date;
  sellDate: Date;
  phase: Phase;
  daysUntilBuy: number;
  daysUntilSell: number;
  daysUntilNextCycleBuy: number;
  buyProgress: number; // 0..1 elapsed of the 500-day pre-halving window
  sellProgress: number; // 0..1 elapsed since last halving toward sell
}

const DAY = 86_400_000;

export function addDays(d: Date, n: number): Date {
  return new Date(d.getTime() + n * DAY);
}

export function daysBetween(a: Date, b: Date): number {
  // Compute in UTC so the result is identical on the SSR server (usually UTC) and the
  // client (any user timezone). Previously this used LOCAL midnight, which made the
  // countdown "days" number differ between server and client on non-UTC timezones and
  // triggered React hydration mismatches (error #418).
  const aUtc = Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), a.getUTCDate());
  const bUtc = Date.UTC(b.getUTCFullYear(), b.getUTCMonth(), b.getUTCDate());
  return Math.round((bUtc - aUtc) / DAY);
}

export function computeCycle(now: Date, nextHalving: Date, lastHalving: Date): CycleInfo {
  // The buy date is the *announced* T−500 date when the site has published one
  // for this cycle. Deriving it from the live halving projection made it slide
  // with block pace — and jump ~5 days when the height fetch failed — so the
  // homepage title, the pillar title and the paper position each named a
  // different day. See PUBLISHED_BUY_POINTS in halvings.ts.
  const derivedBuyDate = addDays(nextHalving, -WINDOW_DAYS);
  const buyDate = publishedBuyDate(derivedBuyDate) ?? derivedBuyDate;
  const sellDate = addDays(nextHalving, WINDOW_DAYS);
  let phase: Phase;
  if (now < buyDate) phase = "wait-buy";
  else if (now < sellDate) phase = "wait-sell";
  else phase = "done";

  const buyWindowStart = addDays(buyDate, -WINDOW_DAYS); // pre-buy 500-day track

  // Whole UTC days, not milliseconds: the server and the browser render these
  // progress values at slightly different instants, and a ms-precision width
  // (e.g. 92.3375213611111%) differs on every load, which breaks hydration.
  // Day precision makes both renders identical and still moves once a day.
  const buyProgress = Math.max(0, Math.min(1, daysBetween(buyWindowStart, now) / WINDOW_DAYS));
  const sellProgress = Math.max(0, Math.min(1, daysBetween(nextHalving, now) / WINDOW_DAYS));

  return {
    now,
    nextHalving,
    lastHalving,
    buyDate,
    sellDate,
    phase,
    daysUntilBuy: Math.max(0, daysBetween(now, buyDate)),
    daysUntilSell: Math.max(0, daysBetween(now, sellDate)),
    daysUntilNextCycleBuy: Math.max(0, daysBetween(now, buyDate)),
    buyProgress,
    sellProgress,
  };
}

// Formatters live in format.ts; re-exported here for backward compatibility.
export { formatUsd, formatDate, formatUtc } from "./format.ts";
