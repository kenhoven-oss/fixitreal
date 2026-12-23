import { test } from "node:test";
import assert from "node:assert/strict";
import { MODELS, PATTERNS, RESULTS, LABEL_READINGS, decodePattern, patternDescription } from "../src/lib/tools/outlet-decoder.ts";

test("each supported model maps all eight patterns conservatively", () => {
  const expected = {
    "000": "open-hot", "001": "open-neutral", "010": "open-ground", "011": "normal",
    "100": "unknown", "101": "hot-ground-reversed", "110": "hot-neutral-reversed", "111": "unknown",
  };
  for (const model of MODELS) {
    for (const pattern of PATTERNS) {
      assert.equal(decodePattern(model.id, pattern), expected[pattern]);
    }
  }
});

test("unrecognized model and invalid pattern cannot produce a diagnosis", () => {
  for (const pattern of PATTERNS) assert.equal(decodePattern("other", pattern), "unknown");
  for (const model of MODELS) {
    for (const input of ["", "0101", "toString", "__proto__", "flashing"]) {
      assert.equal(decodePattern(model.id, input), "unknown");
    }
  }
});

test("all abnormal readings require caution or stopping; none propose a repair", () => {
  for (const reading of LABEL_READINGS) {
    const outcome = RESULTS[reading];
    assert.ok(outcome.meaning.length > 0 && outcome.action.length > 0);
    assert.match(outcome.action, /qualified electrician/i);
    assert.equal(outcome.status, reading === "normal" ? "limited" : reading === "unknown" ? "uncertain" : "stop");
  }
  assert.match(RESULTS.normal.meaning, /not proof/i);
  assert.match(RESULTS["open-hot"].action, /proof/i);
});

test("light descriptions never rely on color only", () => {
  assert.equal(patternDescription("101"), "Left on, Middle off, Right on");
  assert.equal(patternDescription("000"), "Left off, Middle off, Right off");
});
