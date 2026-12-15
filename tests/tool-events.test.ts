import { test } from "node:test";
import assert from "node:assert/strict";
import {
  classifyOutcome,
  completeProps,
  createOnceGate,
  isGenuineCompletion,
  isHalfVisible,
  partsViewProps,
  startProps,
} from "../src/lib/analytics/tool-events.ts";

test("outcome: nothing shown is not an outcome", () => {
  assert.equal(classifyOutcome([]), null);
});

test("outcome: DIY checks are self-fix", () => {
  assert.equal(classifyOutcome([{ who: "diy" }, { who: "diy-with-care" }]), "self-fix");
});

test("outcome: a first check that is a dealer job is professional", () => {
  assert.equal(classifyOutcome([{ who: "pro" }, { who: "diy" }]), "professional");
});

test("outcome: a later dealer job is mixed", () => {
  assert.equal(classifyOutcome([{ who: "diy" }, { who: "pro" }]), "mixed");
});

test("completion needs a symptom, a shown check and one second of visibility", () => {
  const ok = { symptomChosen: true, checks: [{ who: "diy" as const }], visibleMs: 1000 };
  assert.equal(isGenuineCompletion(ok), true);
  assert.equal(isGenuineCompletion({ ...ok, symptomChosen: false }), false);
  assert.equal(isGenuineCompletion({ ...ok, checks: [] }), false);
  assert.equal(isGenuineCompletion({ ...ok, visibleMs: 999 }), false);
});

test("a professional-service recommendation is a genuine completion", () => {
  const input = { symptomChosen: true, checks: [{ who: "pro" as const }], visibleMs: 2500 };
  assert.equal(isGenuineCompletion(input), true);
  assert.equal(classifyOutcome(input.checks), "professional");
});

test("once gate counts each key once", () => {
  const gate = createOnceGate();
  assert.equal(gate("a"), true);
  assert.equal(gate("a"), false);
  assert.equal(gate("b"), true);
});

test("event properties carry the category and no free text fields", () => {
  const s = startProps({ tool: "t", machine: "m", symptom: "s", placement: "tool" });
  const c = completeProps({ tool: "t", machine: "m", symptom: "s", placement: "tool", outcome: "self-fix", checksShown: 3, questionsAnswered: 1 });
  const p = partsViewProps({ group: "g", page: "/advice/x" });
  for (const props of [s, c, p]) {
    assert.equal(props.category, "outdoor-power");
    for (const v of Object.values(props)) assert.ok(["string", "number", "boolean"].includes(typeof v));
  }
  assert.deepEqual(Object.keys(s).sort(), ["category", "machine", "placement", "symptom", "tool"]);
});

test("half visible: small block needs half of itself, tall block needs half the viewport", () => {
  assert.equal(isHalfVisible({ isIntersecting: true, ratio: 0.5, visibleHeight: 100, viewportHeight: 800 }), true);
  assert.equal(isHalfVisible({ isIntersecting: true, ratio: 0.2, visibleHeight: 100, viewportHeight: 800 }), false);
  assert.equal(isHalfVisible({ isIntersecting: true, ratio: 0.1, visibleHeight: 450, viewportHeight: 800 }), true);
  assert.equal(isHalfVisible({ isIntersecting: false, ratio: 1, visibleHeight: 900, viewportHeight: 800 }), false);
});
