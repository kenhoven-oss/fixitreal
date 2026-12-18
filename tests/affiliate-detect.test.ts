import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { hasAffiliateContent } from "../src/lib/affiliate-detect.ts";

function mdxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) return mdxFiles(p);
    return e.name.endsWith(".mdx") ? [p] : [];
  });
}

test("every article with a <PartsSearchLinks> block gets the disclosure banner", () => {
  const withParts = mdxFiles("src/content/articles").filter((f) =>
    readFileSync(f, "utf8").includes("<PartsSearchLinks"),
  );
  assert.ok(withParts.length >= 6, `expected at least 6, found ${withParts.length}`);
  for (const f of withParts) assert.ok(hasAffiliateContent(readFileSync(f, "utf8")), f);
});

test("ProductPicks blocks and amzn.to links count as affiliate content", () => {
  assert.equal(hasAffiliateContent('<ProductPicks id="x" />'), true);
  assert.equal(hasAffiliateContent("[a drill](https://amzn.to/3abcXYZ)"), true);
});

test("plain text is not affiliate content", () => {
  assert.equal(hasAffiliateContent("Clean the gutters and extend the downspouts."), false);
});
