import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { wageIndex } from "../src/content/trade-wage-report.ts";

type WageRow = { area: string; abbr: string; electrician: number; plumber: number };
const data = JSON.parse(readFileSync(new URL("../src/content/trade-wages-2025.generated.json", import.meta.url), "utf8")) as {
  period: string;
  national: WageRow;
  areas: WageRow[];
  stateArchive: { url: string; sha256: string };
  nationalArchive: { url: string; sha256: string };
};
const csv = readFileSync(new URL("../public/downloads/trade-wages-may-2025.csv", import.meta.url), "utf8");

test("complete geography and positive numeric medians, no suppressed or duplicate rows", () => {
  const states = "AK AL AR AZ CA CO CT DC DE FL GA HI IA ID IL IN KS KY LA MA MD ME MI MN MO MS MT NC ND NE NH NJ NM NV NY OH OK OR PA RI SC SD TN TX UT VA VT WA WI WV WY".split(" ");
  assert.equal(data.period, "May 2025");
  assert.equal(data.areas.length, 51);
  assert.deepEqual(data.areas.map(row => row.abbr).sort(), states.sort());
  assert.equal(data.national.abbr, "US");
  for (const row of [data.national, ...data.areas]) {
    assert.ok(Number.isFinite(row.electrician) && row.electrician > 0, row.abbr);
    assert.ok(Number.isFinite(row.plumber) && row.plumber > 0, row.abbr);
  }
});

test("published national and selected state spot checks match source workbooks", () => {
  assert.equal(data.national.electrician, 30.38);
  assert.equal(data.national.plumber, 30.67);
  assert.deepEqual(data.areas.find(row => row.abbr === "OH"), { area: "Ohio", abbr: "OH", electrician: 31.11, plumber: 30.45 });
  assert.deepEqual(data.areas.find(row => row.abbr === "OR"), { area: "Oregon", abbr: "OR", electrician: 48.71, plumber: 46.66 });
  assert.deepEqual(data.areas.find(row => row.abbr === "DC"), { area: "District of Columbia", abbr: "DC", electrician: 37.97, plumber: 48.57 });
});

test("wage index uses the correct national comparison and rounded integer", () => {
  assert.equal(wageIndex(data.national.electrician, data.national.electrician), 100);
  assert.equal(wageIndex(data.national.plumber, data.national.plumber), 100);
  assert.equal(wageIndex(48.71, 30.38), 160);
  assert.equal(wageIndex(23.39, 30.67), 76);
});

test("CSV values and sources exactly match rendered dataset", () => {
  const rows = csv.trimEnd().split("\n");
  assert.equal(rows.length, 53);
  for (const [i, row] of [data.national, ...data.areas].entries()) {
    const source = row.abbr === "US" ? data.nationalArchive : data.stateArchive;
    assert.equal(rows[i + 1], [row.area, row.abbr, data.period, row.electrician.toFixed(2), row.plumber.toFixed(2), source.url].join(","));
  }
  for (const source of [data.nationalArchive, data.stateArchive]) {
    assert.match(source.url, /^https:\/\/www\.bls\.gov\/oes\/special-requests\//);
    assert.match(source.sha256, /^[0-9a-f]{64}$/);
  }
});
