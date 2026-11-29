import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { BUY_POINT_DAY, BUY_POINT_ISO } from "./buy-signal.ts";
import {
  PUBLISHED_BUY_POINTS,
  WINDOW_DAYS,
  addDays,
  buildHalvingCycles,
  buildHalvingEstimate,
  cycleFromHistorical,
  publishedBuyDate,
  publishedBuyDateIso,
  type NetworkState,
} from "./halvings.ts";
import { computeCycle } from "./phase.ts";

const LAST_HALVING = new Date("2024-04-20T00:09:27.000Z");

function cycleAt(halvingDay: string, nowDay = "2026-11-29") {
  return computeCycle(
    new Date(`${nowDay}T12:00:00Z`),
    new Date(`${halvingDay}T00:00:00Z`),
    LAST_HALVING,
  );
}

function isoDay(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/**
 * The three dates the site actually served for one buy point, per the GA4
 * page-title report for 1–28 November 2026. All three must now resolve to the
 * announced date, because the paper position was opened on it.
 */
const SERVED_HALVING_PROJECTIONS = [
  "2028-04-11", // published projection: "projected April 11, 2028"
  "2028-04-12", // live tip projection at the time (also what /bitcoin-halving-calendar.ics served)
  "2028-04-17", // fallback projection when the block-height fetch failed ("Buy 4 Dec 2026")
];

describe("published buy points", () => {
  it("announces the buy date the paper position was opened on", () => {
    assert.equal(PUBLISHED_BUY_POINTS[0]?.buyDate, BUY_POINT_DAY);
    assert.equal(PUBLISHED_BUY_POINTS[0]?.halvingBlock, 1_050_000);
  });

  it("pins T−500 for every halving projection the site has served", () => {
    for (const halvingDay of SERVED_HALVING_PROJECTIONS) {
      const cycle = cycleAt(halvingDay);
      assert.equal(isoDay(cycle.buyDate), "2026-11-28", `${halvingDay} → ${isoDay(cycle.buyDate)}`);
    }
  });

  it("matches the fixed buy point the hero, ledger and signal page use", () => {
    for (const halvingDay of SERVED_HALVING_PROJECTIONS) {
      assert.equal(isoDay(cycleAt(halvingDay).buyDate), BUY_POINT_DAY);
    }
    // The UTC instant, not only the day: the entry price is the close at this
    // exact timestamp, so a timezone shift would move the recorded entry.
    assert.equal(Date.parse(BUY_POINT_ISO), Date.parse(`${BUY_POINT_DAY}T00:00:00Z`));
  });

  it("leaves the next cycle and every historical cycle on the derived date", () => {
    // 2032 halving: derived T−500 is years away from the announced one.
    const next = cycleAt("2032-04-20", "2028-09-01");
    assert.equal(isoDay(next.buyDate), addDays("2032-04-20", -WINDOW_DAYS));

    const historical = cycleFromHistorical(
      {
        number: 4,
        block: 840_000,
        date: "2024-04-20",
        timestamp: "2024-04-20T00:09:27Z",
        label: "2024",
      },
      Date.parse("2026-11-29T00:00:00Z"),
    );
    assert.equal(historical.tMinus500, addDays("2024-04-20", -WINDOW_DAYS));
  });

  it("keeps the anchored date when the live projection drifts", () => {
    const live: NetworkState = {
      height: 978_400,
      heightSource: "live",
      interval: {
        seconds: 600,
        source: "observed",
        sampleSize: 144,
        sampleSpanBlocks: 144,
        confidence: "high",
      },
      observedAt: Date.parse("2026-11-29T00:00:00Z"),
    };
    const estimate = buildHalvingEstimate(live);
    const cycle = computeCycle(
      new Date("2026-11-29T00:00:00Z"),
      new Date(estimate.estimatedTimestamp),
      LAST_HALVING,
    );
    assert.equal(isoDay(cycle.buyDate), "2026-11-28");

    const cycles = buildHalvingCycles(Date.parse("2026-11-29T00:00:00Z"), estimate);
    const current = cycles[cycles.length - 1];
    assert.equal(current?.tMinus500, "2026-11-28");
  });

  it("reports the window as open on the announced date", () => {
    const onTheDay = cycleAt("2028-04-12", "2026-11-28");
    assert.equal(onTheDay.phase, "wait-sell");
    assert.equal(onTheDay.daysUntilBuy, 0);
    assert.equal(isoDay(onTheDay.buyDate), "2026-11-28");

    const before = cycleAt("2028-04-12", "2026-11-27");
    assert.equal(before.phase, "wait-buy");
    assert.equal(before.daysUntilBuy, 1);
  });

  it("returns UTC midnight so callers can compare days directly", () => {
    const announced = publishedBuyDate(
      new Date(Date.parse("2028-04-12T00:00:00Z") - WINDOW_DAYS * 86_400_000),
    );
    assert.ok(announced);
    assert.equal(announced.toISOString(), "2026-11-28T00:00:00.000Z");
    assert.equal(publishedBuyDateIso("2026-11-29"), "2026-11-28");
  });

  it("does not snap a date far outside the tolerance window", () => {
    assert.equal(publishedBuyDateIso("2027-01-20"), null);
    assert.equal(publishedBuyDateIso("2026-11-10"), null);
  });
});
