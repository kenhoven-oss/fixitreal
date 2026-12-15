// Shared helpers for the technical reference library (docs/reference-library).
import { readFileSync } from "node:fs";

/** Minimal RFC 4180 CSV parser: quoted fields, doubled quotes, CRLF. */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQuotes) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') inQuotes = false;
      else field += c;
    } else if (c === '"' && field === "") inQuotes = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((x) => x !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) {
    row.push(field);
    if (row.some((x) => x !== "")) rows.push(row);
  }
  return rows;
}

export function readTable(path) {
  const rows = parseCsv(readFileSync(path, "utf8"));
  const [head, ...body] = rows;
  return body.map((r, i) => {
    if (r.length !== head.length) throw new Error(`${path}: row ${i + 2} has ${r.length} fields, expected ${head.length}`);
    return Object.fromEntries(head.map((h, j) => [h, r[j]]));
  });
}

/** Lowercase, drop punctuation, collapse whitespace. Used to compare short quotes with extracted text. */
export function normalize(s) {
  return s
    .toLowerCase()
    .replace(/['‘’“”]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
