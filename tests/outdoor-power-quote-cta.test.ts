import { test } from "node:test";
import assert from "node:assert/strict";
import { isOutdoorPowerArticle } from "../src/content/outdoor-power-hub.ts";

test("hub slugs in the advice pillar are outdoor power articles", () => {
  assert.ok(isOutdoorPowerArticle("advice", "snow-blower-wont-start", ""));
  assert.ok(isOutdoorPowerArticle("advice", "small-engine-model-number", ""));
});

test("a body using PartsSearchLinks counts, whatever the slug", () => {
  assert.ok(isOutdoorPowerArticle("advice", "some-new-guide", "text\n<PartsSearchLinks engine=\"x\" />"));
});

test("ordinary advice and same-slug articles in other pillars do not count", () => {
  assert.ok(!isOutdoorPowerArticle("advice", "furnace-not-igniting", "body"));
  assert.ok(!isOutdoorPowerArticle("costs", "snow-blower-wont-start", "body"));
});
