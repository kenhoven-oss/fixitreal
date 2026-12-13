/**
 * CSV form of the permit-fee table (F-06).
 *
 *   npm run test:unit
 *
 * The fee strings are authorities' own wording and often contain commas,
 * quotes and dollar signs, so escaping is what can silently break a citer's
 * spreadsheet. Row content itself is shared with the page through
 * permitFeeRows(), so it is not re-tested here.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  PERMIT_FEE_CSV_HEADER,
  PERMIT_FEE_DOWNLOADS,
  csvField,
  formatIsoDateLong,
  permitFeeCitation,
  permitFeesToCsv,
} from "../src/lib/permit-fee-csv.ts";

test("plain header names, one line per row, CRLF line ends", () => {
  const csv = permitFeesToCsv([
    { city: "Austin, TX", fee: "$45.00", scheduleDated: "October 1, 2025", authority: "City of Austin", sourceUrl: "https://example.gov/fees.pdf" },
  ]);
  const lines = csv.split("\r\n");
  assert.equal(lines[0], PERMIT_FEE_CSV_HEADER.join(","));
  assert.equal(lines[0], "City,Published permit fee,Schedule dated,Permitting authority,Source URL");
  assert.equal(lines[1], '"Austin, TX",$45.00,"October 1, 2025",City of Austin,https://example.gov/fees.pdf');
  assert.equal(lines.length, 3);
  assert.equal(lines[2], "");
});

test("fields with quotes or line breaks are quoted and quotes doubled", () => {
  assert.equal(csvField('Water heater "replacement" $60'), '"Water heater ""replacement"" $60"');
  assert.equal(csvField("line one\nline two"), '"line one\nline two"');
  assert.equal(csvField("no special characters"), "no special characters");
});

test("dates format in UTC, so the build machine's time zone cannot move the day", () => {
  assert.equal(formatIsoDateLong("2026-12-01"), "December 1, 2026");
  assert.equal(formatIsoDateLong("2026-01-01"), "January 1, 2026");
});

test("citation carries site, title, page date and URL", () => {
  assert.equal(
    permitFeeCitation({ siteName: "FixItReal", title: "Water heater permit cost by city", date: "2026-12-01", url: "https://www.fixitreal.com/costs/x" }),
    'FixItReal, "Water heater permit cost by city," updated December 1, 2026, https://www.fixitreal.com/costs/x',
  );
});

test("every download has a CSV path under /downloads/", () => {
  for (const d of Object.values(PERMIT_FEE_DOWNLOADS)) {
    assert.match(d.csvPath, /^\/downloads\/[a-z0-9-]+\.csv$/);
  }
});
