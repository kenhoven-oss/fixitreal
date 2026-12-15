#!/usr/bin/env node
/**
 * Fetches the official manufacturer documents listed in docs/reference-library/sources.csv into
 * reference-cache/ (git-ignored) as plain text, so reviewers can read the actual wording.
 *
 *   node scripts/fetch-reference.mjs            fetch every source not already cached
 *   node scripts/fetch-reference.mjs --refresh  fetch everything again
 *   node scripts/fetch-reference.mjs ID [ID]    fetch only these source ids
 *
 * RULES
 * - The cache is for internal review only. The documents are copyrighted. reference-cache/ is
 *   git-ignored. Never commit it, publish it or paste long passages from it into a page.
 * - Identify honestly (User-Agent below). If a site answers 401, 403 or 429, record it and move on.
 *   Do not retry with another identity, mirror or proxy to get around a restriction.
 * - PDFs need `pdftotext` (poppler). Scanned PDFs without a text layer produce little text: the
 *   script reports that, and such a document must be read as page images instead.
 */
import { mkdirSync, writeFileSync, existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { readTable } from "./reference-lib.mjs";

const UA = "FixItRealReferenceFetcher/1.0 (internal technical reference; https://www.fixitreal.com)";
const CACHE = "reference-cache";
const args = process.argv.slice(2);
const refresh = args.includes("--refresh");
const only = args.filter((a) => !a.startsWith("--"));

mkdirSync(CACHE, { recursive: true });
const indexPath = join(CACHE, "INDEX.json");
const index = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, "utf8")) : {};

function htmlToText(html) {
  return html
    .replace(/<(script|style|nav|header|footer)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<\/(p|div|li|tr|h[1-6]|table|ul|ol)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&rsquo;|&lsquo;/g, "'")
    .replace(/&[a-z]+;/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n\s*\n+/g, "\n");
}

for (const s of readTable("docs/reference-library/sources.csv")) {
  if (only.length && !only.includes(s.id)) continue;
  if (!refresh && index[s.id]?.http === 200 && existsSync(join(CACHE, `${s.id}.txt`))) {
    console.log(`cached   ${s.id}`);
    continue;
  }
  const res = await fetch(s.url, { headers: { "user-agent": UA }, redirect: "follow" });
  const rec = { url: s.url, fetched_on: new Date().toISOString().slice(0, 10), http: res.status };
  if (res.status !== 200) {
    index[s.id] = rec;
    console.log(`BLOCKED  ${s.id} HTTP ${res.status} (not retrying with another identity)`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  let text;
  if (s.format === "pdf") {
    const pdf = join(CACHE, `${s.id}.pdf`);
    writeFileSync(pdf, buf);
    text = execFileSync("pdftotext", [pdf, "-"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  } else {
    writeFileSync(join(CACHE, `${s.id}.html`), buf);
    text = htmlToText(buf.toString("utf8"));
  }
  writeFileSync(join(CACHE, `${s.id}.txt`), text);
  rec.bytes = buf.length;
  rec.text_chars = text.length;
  rec.text_sha256 = createHash("sha256").update(text).digest("hex");
  index[s.id] = rec;
  console.log(`fetched  ${s.id} ${rec.text_chars} chars${rec.text_chars < 2000 ? "  WARNING: little text, may be scanned; read page images" : ""}`);
  await new Promise((r) => setTimeout(r, 1000));
}
writeFileSync(indexPath, JSON.stringify(index, null, 2) + "\n");
