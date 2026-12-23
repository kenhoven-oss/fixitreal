/**
 * Unit tests for the robots.txt rule that keeps bots off the analytics
 * endpoints.
 *
 *   npm run test:unit
 *
 * Why this is worth testing: one wrong character in this list could become
 * `Disallow: /` and take the whole site out of search. `src/app/robots.ts`
 * uses the `@/` alias, which node cannot resolve, so the list is tested from
 * its own module and the rules are tested from the built robots.txt (skipped
 * when there is no build).
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { analyticsEndpointPaths } from "../src/lib/robots-analytics-paths.ts";

const EXPECTED = ["/338927316c95cc54/", "/62f13b447c1b8384/"];

/** Same list as `blockedTrainingCrawlers` in src/app/robots.ts. */
const TRAINING_CRAWLERS = [
  "GPTBot",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "Meta-ExternalAgent",
  "cohere-ai",
  "anthropic-ai",
  "ClaudeBot",
];

const BUILT = new URL("../.next/server/app/robots.txt.body", import.meta.url);
const skip = existsSync(BUILT) ? false : "no build output; run `npm run build` first";

/** User-agent -> its Allow and Disallow values. */
function builtGroups() {
  const groups = new Map<string, { allow: string[]; disallow: string[] }>();
  let current: { allow: string[]; disallow: string[] } | undefined;
  for (const line of readFileSync(BUILT, "utf8").split("\n")) {
    const [, key, value] = line.match(/^([\w-]+):\s*(.*)$/) ?? [];
    if (key === "User-Agent") {
      current = { allow: [], disallow: [] };
      groups.set(value, current);
    } else if (key === "Allow") current?.allow.push(value);
    else if (key === "Disallow") current?.disallow.push(value);
  }
  return groups;
}

test("the disallow list is exactly the two analytics endpoints", () => {
  assert.deepEqual(analyticsEndpointPaths, EXPECTED);
});

test("every disallow entry is a 16-digit hex folder, never the whole site", () => {
  for (const path of analyticsEndpointPaths) assert.match(path, /^\/[0-9a-f]{16}\/$/);
});

test("built robots.txt: the default rule allows / and blocks only the endpoints", { skip }, () => {
  assert.deepEqual(builtGroups().get("*"), { allow: ["/"], disallow: EXPECTED });
});

test("built robots.txt: only the training crawlers are blocked from /", { skip }, () => {
  const blocked = [...builtGroups()].filter(([, g]) => g.disallow.includes("/")).map(([ua]) => ua);
  assert.deepEqual(blocked, TRAINING_CRAWLERS);
});
