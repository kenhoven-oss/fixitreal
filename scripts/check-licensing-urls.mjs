#!/usr/bin/env node
/**
 * check-licensing-urls — HEAD/GET every `sourceUrl` in
 * src/content/state-licensing.ts and report dead or redirected ones.
 *
 * Why: the 2026-12-03 re-verification (docs/licensing-verification-2026-12-03.md)
 * found 18 of 26 minor defects were simply URLs that had died or moved since
 * September. A reader who clicks a dead "verify this" link stops trusting the
 * sentence next to it. This script catches that between annual re-checks.
 *
 * Not part of `check-all` on purpose: it needs the open internet and
 * government sites are slow and flaky. Run it by hand, roughly monthly:
 *
 *   npm run check-licensing-urls
 *
 * Exit code is 1 if any URL returns 4xx/5xx or fails to connect; redirects
 * (3xx) are reported but don't fail the run, since many agencies redirect
 * http→https or www→apex legitimately. Review the redirect targets anyway —
 * a redirect to an agency home page usually means the specific page is gone.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const file = resolve(here, "../src/content/state-licensing.ts");
const src = readFileSync(file, "utf8");

// Pull (state, trade, url) triples out of the data file without importing TS.
const stateRe = /^\s{2}"?([a-z-]+)"?:\s*\{/gm;
const entryRe = /^\s{4}(electrician|plumber|homeImprovement):\s*\{[^\n]*?sourceUrl:\s*"([^"]+)"/gm;

const states = [];
let m;
while ((m = stateRe.exec(src))) states.push({ name: m[1], index: m.index });

const rows = [];
while ((m = entryRe.exec(src))) {
  const state = [...states].reverse().find((s) => s.index < m.index)?.name ?? "?";
  rows.push({ state, trade: m[1], url: m[2] });
}

if (rows.length === 0) {
  console.error("check-licensing-urls: no sourceUrl entries found — did the file format change?");
  process.exit(2);
}

const UA = "FixItReal link checker (+https://www.fixitreal.com/about/methodology)";
const TIMEOUT_MS = 15000;

async function probe(url) {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try {
    // Try HEAD first; many .gov servers reject it, so fall back to GET.
    let res = await fetch(url, { method: "HEAD", redirect: "manual", signal: ctl.signal, headers: { "user-agent": UA } });
    if (res.status === 405 || res.status === 403 || res.status === 501) {
      res = await fetch(url, { method: "GET", redirect: "manual", signal: ctl.signal, headers: { "user-agent": UA } });
    }
    return { status: res.status, location: res.headers.get("location") ?? "" };
  } catch (err) {
    return { status: 0, error: err?.name === "AbortError" ? "timeout" : String(err?.cause?.code ?? err?.message ?? err) };
  } finally {
    clearTimeout(t);
  }
}

const results = [];
// Modest concurrency; these are small government servers.
const CONCURRENCY = 4;
let cursor = 0;
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (cursor < rows.length) {
      const row = rows[cursor++];
      results.push({ ...row, ...(await probe(row.url)) });
    }
  })
);

results.sort((a, b) => a.state.localeCompare(b.state) || a.trade.localeCompare(b.trade));

let dead = 0;
let redirected = 0;
for (const r of results) {
  let tag;
  if (r.status === 0) { tag = `FAIL   (${r.error})`; dead++; }
  else if (r.status >= 400) { tag = `FAIL   (HTTP ${r.status})`; dead++; }
  else if (r.status >= 300) { tag = `REDIR  (${r.status} → ${r.location || "?"})`; redirected++; }
  else tag = `ok     (${r.status})`;
  console.log(`${tag.padEnd(60)} ${r.state}/${r.trade}  ${r.url}`);
}

console.log(`\ncheck-licensing-urls: ${results.length} URLs · ${dead} dead · ${redirected} redirected · ${results.length - dead - redirected} ok`);
if (dead > 0) {
  console.log("Dead URLs need a replacement sourceUrl and a re-check of the entry's claims against the new page.");
  process.exit(1);
}
