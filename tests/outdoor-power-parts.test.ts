import { test } from "node:test";
import assert from "node:assert/strict";
import { PARTS, PART_GROUPS, partSearchUrl } from "../src/content/outdoor-power-parts.ts";


const VISITOR_TEXT = (p: (typeof PARTS)[keyof typeof PARTS]) =>
  [p.name, p.why, p.warning, p.rule ?? "", p.label].join(" ");

test("every part has a warning, a label and an equipment list", () => {
  for (const p of Object.values(PARTS)) {
    assert.ok(p.warning.length > 40, `${p.id} warning`);
    assert.ok(p.label.startsWith("Search Amazon"), `${p.id} label says it is a search`);
    assert.ok(p.appliesTo.length >= 1, `${p.id} appliesTo`);
  }
});

test("safety-critical parts carry a specific rule", () => {
  for (const p of Object.values(PARTS)) {
    if (p.safetyCritical) assert.ok((p.rule ?? "").length > 40, `${p.id} needs a rule`);
  }
});

test("search phrases are generic: no digits, so no part numbers", () => {
  for (const p of Object.values(PARTS)) assert.ok(!/\d/.test(p.search), `${p.id}: ${p.search}`);
});

test("no part numbers, ASINs, prices or fit claims in visitor text", () => {
  for (const p of Object.values(PARTS)) {
    const t = VISITOR_TEXT(p);
    assert.ok(!/\bB0[0-9A-Z]{8}\b/.test(t), `${p.id} ASIN`);
    assert.ok(!/\$\s?\d/.test(t), `${p.id} price`);
    assert.ok(!/\b(OEM|guaranteed|will fit|fits your|compatible with|approved)\b/i.test(t), `${p.id} fit claim: ${t}`);
    assert.ok(!/\b\d{2,}-\d{3,}/.test(t), `${p.id} part-number pattern`);
  }
});

test("shear pin rule forbids ordinary bolts", () => {
  const r = PARTS["shear-pins"].rule ?? "";
  assert.match(r, /never/i);
  assert.match(r, /bolt/i);
});

test("every search link is a tagged Amazon search", () => {
  for (const p of Object.values(PARTS)) {
    for (const eq of p.appliesTo) {
      const u = partSearchUrl(p, eq);
      assert.match(u, /^https:\/\/www\.amazon\.com\/s\?k=/);
      assert.match(u, /&tag=fixitreal-20$/);
    }
  }
});

test("groups reference real parts and only parts that apply to their equipment", () => {
  for (const [id, g] of Object.entries(PART_GROUPS)) {
    assert.ok(g.parts.length >= 1, id);
    for (const pid of g.parts) {
      assert.ok(PARTS[pid], `${id}: ${pid}`);
      assert.ok(PARTS[pid].appliesTo.includes(g.equipment), `${id}: ${pid} does not apply to ${g.equipment}`);
    }
  }
});
