/**
 * Homepage quote box: job list, form selection and homepage placement.
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildNetworxConfig } from "../src/lib/networx.ts";
import { HOME_QUOTE_JOBS, homeQuoteFormId, homeQuoteJobValue } from "../src/lib/home-quote-jobs.ts";

const AFF = "0123456789abcdef0123456789abcdef"; // made-up, well-formed
const on = buildNetworxConfig({ NEXT_PUBLIC_NETWORX_AFF_ID: AFF, NEXT_PUBLIC_NETWORX_FORM_ID: "2215" });
const off = buildNetworxConfig({});

test("four jobs, in order", () => {
  assert.deepEqual(
    HOME_QUOTE_JOBS.map((job) => job.value),
    ["water", "electrical", "drywall", "other"]
  );
});

test("form on -> each job resolves to its form, other and no selection to the default", () => {
  const expected = { water: "8414", electrical: "8415", drywall: "8416", other: "2215", "": "2215" };
  for (const [value, id] of Object.entries(expected)) {
    assert.equal(homeQuoteFormId(value, on), id, `job "${value}"`);
  }
});

test("form off -> null for every job and for no selection", () => {
  for (const value of [...HOME_QUOTE_JOBS.map((job) => job.value), ""]) {
    assert.equal(homeQuoteFormId(value, off), null, `job "${value}"`);
  }
});

test("no selection is reported as other", () => {
  assert.equal(homeQuoteJobValue(""), "other");
  assert.equal(homeQuoteJobValue("water"), "water");
});

test("the homepage renders the box once and no longer has the old quote panel", () => {
  const page = readFileSync(new URL("../src/app/page.tsx", import.meta.url), "utf8");
  assert.equal(page.match(/<HomeQuoteBox\b/g)?.length, 1);
  assert.ok(!page.includes('placement="hub-home"'));
});
