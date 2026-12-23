import test from "node:test";
import assert from "node:assert/strict";
import { evaluateFloor, EMPTY_INPUT, type FloorInputs } from "../src/lib/floor-readiness.ts";

const valid: FloorInputs = {
  ...EMPTY_INPUT, profile: "lifeproof", substrate: "wood", approved: "yes",
  structure: "yes", moisture: "yes", suspect: "no", abrupt: "no",
  clean: "yes", installation: "yes", measuredSpan: "10", gap: "0.25", slope: "1",
};

test("empty state can never pass", () => assert.equal(evaluateFloor(EMPTY_INPUT).verdict, "unknown"));
test("exact flatness and slope boundaries pass only as reported checks", () => assert.equal(evaluateFloor(valid).verdict, "pass"));
test("high gap becomes preparation required", () => assert.equal(evaluateFloor({ ...valid, gap: "0.75" }).verdict, "prep"));
test("shorter straightedge cannot be extrapolated", () => assert.equal(evaluateFloor({ ...valid, measuredSpan: "4", gap: "0.1" }).verdict, "unknown"));
test("flat but excessive slope is a stop", () => assert.equal(evaluateFloor({ ...valid, gap: "0", slope: "1.01" }).verdict, "stop"));
test("abrupt transition overrides in-tolerance measurement", () => assert.equal(evaluateFloor({ ...valid, abrupt: "yes" }).verdict, "prep"));
test("structural, moisture, asbestos and incompatible substrate stop even with perfect flatness", () => {
  for (const scenario of [{ structure: "no" }, { moisture: "no" }, { suspect: "yes" }, { approved: "no" }, { substrate: "carpet-floating" }] as Partial<FloorInputs>[]) {
    assert.equal(evaluateFloor({ ...valid, gap: "0", ...scenario }).verdict, "stop");
  }
});
test("not checked and invalid inputs cannot pass", () => {
  for (const gap of ["", " ", "-0.1", "Infinity", "1/4", "abc", "1e-3"]) {
    assert.equal(evaluateFloor({ ...valid, gap }).verdict, "unknown");
  }
  for (const missing of [{ suspect: "" }, { installation: "" }, { approved: "" }, { profile: "" }, { moisture: "" }, { structure: "" }] as Partial<FloorInputs>[]) {
    assert.equal(evaluateFloor({ ...valid, ...missing }).verdict, "unknown");
  }
});
test("custom manual compares the exact entered span and tolerance", () => {
  const custom = { ...valid, profile: "custom", flatSpan: "6", flatLimit: "0.125", measuredSpan: "6", gap: "0.125", otherSlope: "yes" } as const;
  assert.equal(evaluateFloor(custom).verdict, "pass");
  assert.equal(evaluateFloor({ ...custom, gap: "0.126" }).verdict, "prep");
  assert.equal(evaluateFloor({ ...custom, otherSlope: "" }).verdict, "unknown");
  assert.equal(evaluateFloor({ ...custom, flatLimit: "" }).verdict, "unknown");
});
test("known hazard cannot be hidden by an incomplete measurement", () => assert.equal(evaluateFloor({ ...valid, suspect: "yes", gap: "" }).verdict, "stop"));
