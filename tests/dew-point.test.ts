/**
 * Dew point math behind the window condensation calculator.
 *
 * Expected values were worked independently, not copied from program
 * output:
 *   - Magnus with a = 17.625, b = 243.04 evaluated by hand / in a separate
 *     script.
 *   - Buck (1981) saturation vapour pressure, es = 6.1121·exp((18.678 −
 *     T/234.5)·T/(257.14 + T)), inverted by bisection. Magnus must agree with
 *     it within 0.05 °C over indoor conditions.
 *   - Window-manufacturer condensation manual worked example: 70 °F at 40% RH
 *     → dew point 44 °F; at 30% RH → 37 °F.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  cToF,
  dewPointC,
  dewPointF,
  fToC,
  glassVerdict,
  maxRecommendedIndoorRh,
  relativeHumidity,
} from "../src/lib/calculators/dew-point.ts";

const close = (actual: number, expected: number, tol: number, msg?: string) =>
  assert.ok(Math.abs(actual - expected) <= tol, `${msg ?? ""} expected ${expected} ±${tol}, got ${actual}`);

test("unit conversions", () => {
  assert.equal(fToC(32), 0);
  assert.equal(fToC(212), 100);
  assert.equal(cToF(-40), -40);
  close(fToC(70), 21.111, 0.001);
});

test("Magnus dew point matches hand-worked values", () => {
  close(dewPointC(20, 50), 9.261, 0.002);
  close(dewPointC(25, 60), 16.698, 0.002);
  close(dewPointC(0, 80), -3.039, 0.002);
  // At 100% RH the dew point is the air temperature.
  close(dewPointC(21, 100), 21, 1e-9);
});

test("Magnus agrees with the Buck (1981) equation within 0.05 °C", () => {
  const buckReference: Array<[number, number, number]> = [
    // [T °C, RH %, Buck-inverted dew point °C]
    [20, 50, 9.271],
    [21.1, 40, 6.987],
    [21.1, 30, 2.864],
    [22, 45, 9.532],
    [18, 70, 12.452],
    [-10, 80, -12.791],
  ];
  for (const [t, rh, ref] of buckReference) close(dewPointC(t, rh), ref, 0.05, `T=${t} RH=${rh}`);
});

test("matches the manufacturer worked example (70 °F room)", () => {
  close(dewPointF(70, 40), 44, 0.6);
  close(dewPointF(70, 30), 37, 0.2);
});

test("relative humidity inverts dew point", () => {
  for (const [t, rh] of [[20, 50], [21, 35], [5, 90]]) {
    close(relativeHumidity(t, dewPointC(t, rh)), rh, 1e-9);
  }
});

test("invalid humidity returns NaN instead of a misleading number", () => {
  assert.ok(Number.isNaN(dewPointC(20, 0)));
  assert.ok(Number.isNaN(dewPointC(20, 101)));
  assert.ok(Number.isNaN(dewPointC(Number.NaN, 40)));
});

test("recommended winter humidity follows the published outdoor-temperature table", () => {
  assert.equal(maxRecommendedIndoorRh(45), null);
  assert.equal(maxRecommendedIndoorRh(40), 40);
  assert.equal(maxRecommendedIndoorRh(20), 40);
  assert.equal(maxRecommendedIndoorRh(19), 35);
  assert.equal(maxRecommendedIndoorRh(10), 35);
  assert.equal(maxRecommendedIndoorRh(5), 30);
  assert.equal(maxRecommendedIndoorRh(0), 30);
  assert.equal(maxRecommendedIndoorRh(-5), 25);
  assert.equal(maxRecommendedIndoorRh(-15), 20);
  assert.equal(maxRecommendedIndoorRh(-25), 15);
});

test("glass verdict bands", () => {
  assert.equal(glassVerdict(40, 44.5, "F").verdict, "condensing");
  assert.equal(glassVerdict(44.5, 44.5, "F").verdict, "condensing");
  assert.equal(glassVerdict(46, 44.5, "F").verdict, "borderline");
  assert.equal(glassVerdict(52, 44.5, "F").verdict, "clear");
  assert.equal(glassVerdict(8, 7, "C").verdict, "borderline");
  close(glassVerdict(52, 44.5, "F").margin, 7.5, 1e-9);
});
