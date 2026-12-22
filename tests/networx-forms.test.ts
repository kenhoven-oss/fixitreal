/**
 * Category form selection: page key -> category ID -> default form -> off.
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { buildNetworxConfig, networxEmbedSrc, NETWORX_FORM_ID_PATTERN } from "../src/lib/networx.ts";
import { NETWORX_FORM_IDS, resolveNetworxFormId } from "../src/lib/networx-forms.ts";

const AFF = "471684d6c43cfc529b30d600113dae63";
const on = buildNetworxConfig({ NEXT_PUBLIC_NETWORX_AFF_ID: AFF, NEXT_PUBLIC_NETWORX_FORM_ID: "2215" });
const ids = { water: "3001", electrical: null, drywall: "not-an-id" };

test("a page key resolves to its category form and reaches the embed URL", () => {
  assert.equal(resolveNetworxFormId("water", on, ids), "3001");
  assert.match(networxEmbedSrc(on, resolveNetworxFormId("water", on, ids)!)!, /&aff_to_form_id=3001$/);
});

test("no key, a null ID and a malformed ID all fall back to the default form", () => {
  assert.equal(resolveNetworxFormId(undefined, on, ids), "2215");
  assert.equal(resolveNetworxFormId("electrical", on, ids), "2215");
  assert.equal(resolveNetworxFormId("drywall", on, ids), "2215");
});

test("form off -> null, even when the category form has an ID", () => {
  for (const env of [{}, { NEXT_PUBLIC_NETWORX_AFF_ID: AFF }, { NEXT_PUBLIC_NETWORX_FORM_ID: "2215" }]) {
    assert.equal(resolveNetworxFormId("water", buildNetworxConfig(env), ids), null);
  }
});

test("committed form IDs are null or well-formed", () => {
  for (const [key, id] of Object.entries(NETWORX_FORM_IDS)) {
    assert.ok(id === null || NETWORX_FORM_ID_PATTERN.test(id), `${key}: ${id}`);
  }
});
