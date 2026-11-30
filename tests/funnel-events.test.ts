/**
 * quote_form_submit fires once, on the second load of the Networx form frame.
 * calculator_click only fires for Home Repair Planner calculator URLs.
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { calculatorSlugFromHref, createFrameSubmitDetector } from "../src/lib/funnel-events.ts";

test("quote_form_submit: the first frame load is the form, the second is the submit", () => {
  let submits = 0;
  const onFrameLoad = createFrameSubmitDetector(() => {
    submits += 1;
  });
  onFrameLoad(); // form displayed
  assert.equal(submits, 0, "a form that only loaded was not submitted");
  onFrameLoad(); // frame navigated after the visitor pressed submit
  assert.equal(submits, 1);
  onFrameLoad(); // redirect after the submit
  onFrameLoad();
  assert.equal(submits, 1, "later loads never count a second submit");
});

test("quote_form_submit: each form gets its own counter", () => {
  let a = 0;
  let b = 0;
  const first = createFrameSubmitDetector(() => {
    a += 1;
  });
  const second = createFrameSubmitDetector(() => {
    b += 1;
  });
  first();
  second();
  first();
  assert.deepEqual([a, b], [1, 0]);
});

test("calculator URLs resolve to their slug", () => {
  assert.equal(
    calculatorSlugFromHref("https://homerepairplanner.com/calculators/water-heater-replacement-cost"),
    "water-heater-replacement-cost",
  );
  assert.equal(calculatorSlugFromHref("https://www.homerepairplanner.com/calculators/ac-replacement-cost/"), "ac-replacement-cost");
});

test("everything else is ignored", () => {
  for (const href of [
    null,
    undefined,
    "",
    "not a url",
    "/costs/water-heater-replacement",
    "https://homerepairplanner.com/guides/home-inspection-repair-plan",
    "https://homerepairplanner.com/calculators",
    "https://example.com/calculators/roof-replacement-cost",
    "https://homerepairplanner.com.evil.test/calculators/roof-replacement-cost",
  ]) {
    assert.equal(calculatorSlugFromHref(href), null, String(href));
  }
});
