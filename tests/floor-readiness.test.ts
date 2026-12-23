import test from "node:test";
import assert from "node:assert/strict";
import { evaluateFloor, parseMeasure, EMPTY_INPUT, type FloorInputs } from "../src/lib/floor-readiness.ts";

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
  for (const gap of ["", " ", "-0.1", "Infinity", "1/0", "1/", "/4", "1/4/2", "-1/4", "abc", "1e-3", "0.2 in"]) {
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

const flatness = (i: FloorInputs) => evaluateFloor(i).checks.find((c) => c.name === "Surface flatness")!;
test("tape-measure fractions are read as inches", () => {
  assert.equal(parseMeasure("3/16"), 0.1875);
  assert.equal(parseMeasure("1 1/4"), 1.25);
  assert.equal(parseMeasure("1-1/2"), 1.5);
  assert.equal(parseMeasure(" 1/4 "), 0.25);
  assert.equal(evaluateFloor({ ...valid, gap: "1/4", slope: "1/2" }).verdict, "pass");
  assert.equal(evaluateFloor({ ...valid, gap: "5/16" }).verdict, "prep");
});
test("an over-limit gap on a shorter straightedge is a definite failure", () => {
  const r = flatness({ ...valid, measuredSpan: "6", gap: "1/2" });
  assert.equal(r.severity, "prep");
  assert.match(r.detail, /6-ft straightedge/);
});
test("an in-limit gap on a shorter straightedge never passes", () => {
  assert.equal(flatness({ ...valid, measuredSpan: "6", gap: "0.25" }).severity, "unknown");
  assert.equal(flatness({ ...valid, measuredSpan: "4", gap: "0" }).severity, "unknown");
});
test("a longer straightedge can prove a pass but not a failure", () => {
  assert.equal(flatness({ ...valid, measuredSpan: "12", gap: "0.2" }).severity, "pass");
  assert.equal(flatness({ ...valid, measuredSpan: "12", gap: "0.5" }).severity, "unknown");
});
test("problems are listed before passes, and passes carry no link", () => {
  const r = evaluateFloor({ ...valid, moisture: "", abrupt: "yes", structure: "no" });
  assert.deepEqual(r.checks.slice(0, 3).map((c) => c.severity), ["stop", "prep", "unknown"]);
  assert.equal(r.checks.find((c) => c.name === "Moisture")!.link!.href, "/tools/best-moisture-meters-for-homeowners");
  assert.ok(r.checks.filter((c) => c.severity === "pass").every((c) => !c.link));
});
test("displayed numbers carry no float noise", () => {
  assert.match(flatness({ ...valid, gap: "5/16" }).detail, /^0\.3125 in\./);
});
