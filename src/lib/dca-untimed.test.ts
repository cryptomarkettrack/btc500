import assert from "node:assert/strict";
import test from "node:test";

import { computeUntimedDcaCycle, computeUntimedDcaTotals, type UntimedDcaCycle } from "./dca-untimed.ts";

// Simple 3-day span (spanDays=2): buy days [d0,d1], sell at d2.
function cycle(label: string, windowPrices: (number | null)[]): UntimedDcaCycle {
  return { label, windowPrices, spanDays: windowPrices.length - 1 };
}

test("untimed DCA buys every day, sells at end; same total invested", () => {
  // prices 100,100,100 ; rule buy 100 sell 100 -> flat both.
  const r = computeUntimedDcaCycle(cycle("c", [100, 100, 100]), 100, 1000);
  assert.equal(r.dcaMultiple, 1);
  assert.equal(r.dcaReturn, 0);
  assert.equal(r.ruleMultiple, 1);
  assert.equal(r.ruleReturn, 0);
  assert.equal(r.winner, "tie");
  assert.equal(r.daysUsed, 2);
  assert.equal(r.daysAvailable, 2);
});

test("DCA can beat timing; no fabrication on missing data", () => {
  // sell 200; buy days 100,100 ; rule buys at 150 -> rule=1.333, dca=2
  const r = computeUntimedDcaCycle(cycle("c", [100, 100, 200]), 150, 1000);
  assert.ok(r.dcaMultiple! > r.ruleMultiple!);
  assert.equal(r.winner, "dca");
});

test("rule can beat untimed DCA", () => {
  // rule buys cheap at d0=50; untimed averages higher; sell 100
  const r = computeUntimedDcaCycle(cycle("c", [50, 150, 100]), 50, 1000);
  assert.ok(r.ruleMultiple! > r.dcaMultiple!);
  assert.equal(r.winner, "rule");
});

test("missing sell price -> null result, not a loss", () => {
  const r = computeUntimedDcaCycle(cycle("c", [100, 100, null]), 100, 1000);
  assert.equal(r.dcaReturn, null);
  assert.equal(r.ruleReturn, null); // rule also needs sell
  assert.equal(r.winner, null);
});

test("missing buy day rescales total + discloses daysUsed; not treated as 0", () => {
  // one buy day missing; same total still invested across used days
  const r = computeUntimedDcaCycle(cycle("c", [100, null, 200]), 100, 1000);
  assert.equal(r.daysAvailable, 2);
  assert.equal(r.daysUsed, 1);
  assert.equal(r.dcaMultiple, 2); // invest 1000 on day0 @100 -> 10 BTC -> 2000 @200
  assert.equal(r.dcaReturn, 1000);
});

test("no usable buy day -> null", () => {
  const r = computeUntimedDcaCycle(cycle("c", [null, null, 200]), null, 1000);
  assert.equal(r.dcaReturn, null);
  assert.equal(r.ruleReturn, null);
  assert.equal(r.winner, null);
});

test("totals only over scored windows; honest nulls", () => {
  const ok = computeUntimedDcaCycle(cycle("a", [100, 100, 200]), 100, 1000);
  const bad = computeUntimedDcaCycle(cycle("b", [100, 100, null]), 100, 1000);
  const t = computeUntimedDcaTotals([ok, bad]);
  assert.equal(t.scoredWindows, 1);
  assert.equal(t.ruleTotalReturn, ok.ruleReturn);
  assert.equal(t.dcaTotalReturn, ok.dcaReturn);
  assert.equal(computeUntimedDcaTotals([bad]).ruleTotalReturn, null);
});
