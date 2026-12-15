#!/usr/bin/env node
/**
 * Checks docs/reference-library: sources.csv and claims.csv are well formed, every claim points at a
 * registered source, quotes are short, and (when reference-cache/ exists) every verified claim's
 * quote really appears in its source text. Without the cache it checks structure only.
 */
import { existsSync, readFileSync } from "node:fs";
import { readTable, normalize } from "./reference-lib.mjs";

const errors = [];
const err = (m) => errors.push(m);
const sources = readTable("docs/reference-library/sources.csv");
const claims = readTable("docs/reference-library/claims.csv");
const ids = new Set();
for (const s of sources) {
  if (ids.has(s.id)) err(`duplicate source id ${s.id}`);
  ids.add(s.id);
  for (const k of ["manufacturer", "equipment", "title", "models", "revision", "url", "format", "access"]) if (!s[k]) err(`source ${s.id}: missing ${k}`);
  if (!/^https:\/\//.test(s.url)) err(`source ${s.id}: url must be https`);
  if (!["pdf", "html"].includes(s.format)) err(`source ${s.id}: format must be pdf or html`);
  if (!["official", "third-party"].includes(s.access)) err(`source ${s.id}: access must be official or third-party`);
}
const claimIds = new Set();
let checkedQuotes = 0;
const haveCache = existsSync("reference-cache/INDEX.json");
for (const c of claims) {
  if (claimIds.has(c.claim_id)) err(`duplicate claim id ${c.claim_id}`);
  claimIds.add(c.claim_id);
  for (const k of ["claim", "scope", "source_id", "location", "quote", "method", "status", "verified_on", "used_in"]) if (!c[k]) err(`claim ${c.claim_id}: missing ${k}`);
  if (!["verified", "unverified"].includes(c.status)) err(`claim ${c.claim_id}: status must be verified or unverified`);
  if (c.source_id !== "none" && !ids.has(c.source_id)) err(`claim ${c.claim_id}: unknown source ${c.source_id}`);
  if (c.status === "verified" && (c.source_id === "none" || !/raw text|page image/.test(c.method))) {
    err(`claim ${c.claim_id}: verified needs a registered source and method "raw text" or "page image"`);
  }
  if (c.quote !== "n/a" && c.quote.split(/\s+/).length > 14) err(`claim ${c.claim_id}: quote is ${c.quote.split(/\s+/).length} words, limit is 14`);
  if (haveCache && c.status === "verified" && c.quote !== "n/a" && /raw text/.test(c.method)) {
    const f = `reference-cache/${c.source_id}.txt`;
    if (!existsSync(f)) err(`claim ${c.claim_id}: ${f} is not in the cache; run node scripts/fetch-reference.mjs`);
    else {
      checkedQuotes++;
      if (!normalize(readFileSync(f, "utf8")).includes(normalize(c.quote))) err(`claim ${c.claim_id}: quote not found in ${c.source_id}`);
    }
  }
}
console.log(
  `check-reference-register: ${sources.length} sources, ${claims.length} claims, ` +
    (haveCache ? `${checkedQuotes} quotes matched against the local cache` : "no local cache (structure only; run scripts/fetch-reference.mjs to check quotes)") +
    `, ${errors.length} error(s)`,
);
for (const e of errors) console.error("  - " + e);
process.exit(errors.length ? 1 : 0);
