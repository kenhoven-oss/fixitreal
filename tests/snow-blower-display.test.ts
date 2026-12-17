import { test } from "node:test";
import assert from "node:assert/strict";
import { MACHINES } from "../src/lib/snow-blower/compat.ts";
import { enumerateAnswers, questionsFor, rankCauses, redirectFor, symptomsFor } from "../src/lib/snow-blower/engine.ts";
import { checkSafety, nextCheck, openCheck, topSafety } from "../src/lib/tools/snow-blower-display.ts";

test("on every path, every warning a check needs is in the top box or in that check", () => {
  let paths = 0;
  for (const m of MACHINES) {
    for (const s of symptomsFor(m.id)) {
      for (const a of enumerateAnswers(questionsFor(s, m.id))) {
        if (redirectFor(s, a)) continue;
        paths += 1;
        const ranked = rankCauses(s.id, m.id, a);
        const top = topSafety(ranked, m.power);
        for (const { cause } of ranked) {
          const shown = new Set([...top, ...checkSafety(cause, m.power)]);
          for (const id of cause.safety) {
            if (id.startsWith("service-") && id !== `service-${m.power}`) continue;
            assert.ok(shown.has(id), `${m.id}/${s.id}/${cause.id} lost ${id}`);
          }
        }
        if (m.power === "gas") assert.ok(top.includes("co"), `${m.id}/${s.id} lost the garage warning`);
      }
    }
  }
  assert.ok(paths > 100);
});

test("only this machine's power-down steps are shown", () => {
  for (const m of MACHINES) {
    for (const s of symptomsFor(m.id)) {
      const service = topSafety(rankCauses(s.id, m.id, {}), m.power).filter((id) => id.startsWith("service-"));
      for (const id of service) assert.equal(id, `service-${m.power}`, `${m.id}/${s.id}`);
    }
  }
});

test("the never-use-hands warning is always visible for auger and throw problems", () => {
  for (const m of MACHINES) {
    for (const s of symptomsFor(m.id)) {
      if (!rankCauses(s.id, m.id, {}).some((r) => r.cause.safety.includes("clog"))) continue;
      assert.ok(topSafety(rankCauses(s.id, m.id, {}), m.power).includes("clog"), `${m.id}/${s.id}`);
    }
  }
});

test("open check: first by default, the visitor's pick when valid, none when closed", () => {
  assert.equal(openCheck(["a", "b"], undefined), "a");
  assert.equal(openCheck(["a", "b"], "b"), "b");
  assert.equal(openCheck(["a", "b"], "gone"), "a");
  assert.equal(openCheck(["a", "b"], null), null);
  assert.equal(openCheck([], undefined), null);
});

test("'No' moves to the next untried check, and stops at the end", () => {
  assert.equal(nextCheck(["a", "b", "c"], "a", { a: "no" }), "b");
  assert.equal(nextCheck(["a", "b", "c"], "a", { a: "no", b: "no" }), "c");
  assert.equal(nextCheck(["a", "b", "c"], "c", { c: "no" }), null);
});
