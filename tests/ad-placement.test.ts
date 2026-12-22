/**
 * In-article ad placement rules.
 *
 *   npm run test:unit
 *
 * The synthetic articles below mirror the real structures in
 * src/content/articles (KensTake props blocks, SafetyWarning, ProductPicks,
 * numbered steps, tables). The last test runs the planner over every real
 * article so a new piece of content can never produce a placement that
 * breaks the rules.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  insertArticleAdSlots,
  insertInlineQuoteFormTag,
  insertPriceBoxCtaTag,
  insertQuoteCtaTag,
  planArticleAdPlacements,
  splitsNumberedSeries,
} from "../src/lib/ad-placement.ts";
import { adPolicyForPillar, allowsInBodyQuoteCta, allowsPriceBoxQuoteCta } from "../src/lib/ad-policy.ts";

const words = (n: number, w = "lorem") => Array.from({ length: n }, () => w).join(" ");

function article(sections: { heading: string; body: string }[], intro = words(250)) {
  return [intro, "", ...sections.flatMap((s) => [`## ${s.heading}`, "", s.body, ""])].join("\n");
}

test("maxPlacements 0 returns the source untouched", () => {
  const src = article([
    { heading: "One", body: words(300) },
    { heading: "Two", body: words(300) },
  ]);
  const r = insertArticleAdSlots(src, { maxPlacements: 0 });
  assert.equal(r.source, src);
  assert.equal(r.placements.length, 0);
});

test("two placements: after the intro, and farther down between sections", () => {
  const src = article([
    { heading: "One", body: words(300) },
    { heading: "Two", body: words(300) },
    { heading: "Three", body: words(300) },
    { heading: "Four", body: words(300) },
  ]);
  const r = insertArticleAdSlots(src, { maxPlacements: 2 });
  assert.equal(r.placements.length, 2);
  assert.equal(r.placements[0].heading, "One"); // 250 intro words above it
  assert.ok(r.placements[1].wordsBefore - r.placements[0].wordsBefore >= 350);
  assert.ok(r.totalWords - r.placements[1].wordsBefore >= 150);
  // Slots are their own paragraphs, directly above a heading.
  assert.match(r.source, /\n\n<AdSlot placement="in-article-1" \/>\n\n## One\n/);
  assert.match(r.source, /\n\n<AdSlot placement="in-article-2" \/>\n\n## /);
  // Nothing else changed.
  assert.equal(r.source.replace(/\n\n<AdSlot placement="in-article-\d" \/>\n/g, ""), src);
});

test("a thin intro pushes the first slot to a later section", () => {
  const src = article(
    [
      { heading: "One", body: words(300) },
      { heading: "Two", body: words(300) },
    ],
    words(40)
  );
  const r = planArticleAdPlacements(src, { maxPlacements: 2 });
  assert.equal(r.placements[0]?.heading, "Two");
});

test("short articles get at most one slot, and none above a stub closing section", () => {
  const src = article([
    { heading: "One", body: words(300) },
    { heading: "The one-line version", body: words(20) },
  ]);
  const r = planArticleAdPlacements(src, { maxPlacements: 2 });
  assert.deepEqual(
    r.placements.map((p) => p.heading),
    ["One"]
  );
});

test("never next to safety warnings, calculator output, verdicts or product picks", () => {
  const src = [
    words(250),
    "",
    "<SafetyWarning>",
    "Turn off the breaker first.",
    "</SafetyWarning>",
    "",
    "## After a warning", // prev block is SafetyWarning -> skipped
    "",
    words(400),
    "",
    "## Before a calculator", // next block is CostEstimateBox -> skipped
    "",
    '<CostEstimateBox low={100} high={200} />',
    "",
    words(400),
    "",
    "<ProductPicks id=\"x\" />",
    "",
    "## After product picks", // prev is ProductPicks -> skipped
    "",
    words(400),
    "",
    "## Clean boundary",
    "",
    words(400),
    "",
    "## Another clean boundary",
    "",
    words(400),
  ].join("\n");
  const r = planArticleAdPlacements(src, { maxPlacements: 2 });
  assert.deepEqual(
    r.placements.map((p) => p.heading),
    ["Clean boundary", "Another clean boundary"]
  );
});

test("urgent / safety headings are never used", () => {
  const src = article([
    { heading: "Shut off the gas first", body: words(400) },
    { heading: "If it's sparking right now", body: words(400) },
    { heading: "Fire extinguisher classes", body: words(400) },
    { heading: "What a fair quote looks like", body: words(400) },
    { heading: "Permit and insurance angle", body: words(400) },
  ]);
  const r = planArticleAdPlacements(src, { maxPlacements: 2 });
  assert.deepEqual(
    r.placements.map((p) => p.heading),
    ["What a fair quote looks like", "Permit and insurance angle"]
  );
});

test("headings inside components, code fences and tables are not boundaries", () => {
  const src = [
    words(250),
    "",
    "<KensTake",
    '  summary="x"',
    '  whatIWouldDo="y"',
    "/>",
    "",
    "<KeyTakeaway title=\"t\">",
    "## Not a real heading",
    words(300),
    "</KeyTakeaway>",
    "",
    "```",
    "## also not a heading",
    "```",
    "",
    "## Real heading",
    "",
    "| a | b |",
    "|---|---|",
    "| 1 | 2 |",
    "",
    words(300),
    "",
    "## Right after a table is fine when text follows",
    "",
    words(300),
  ].join("\n");
  const r = planArticleAdPlacements(src, { maxPlacements: 2 });
  for (const p of r.placements) {
    assert.ok(!/Not a real|also not/.test(p.heading), p.heading);
  }
  // "Real heading" is followed by a table, so it is skipped.
  assert.ok(!r.placements.some((p) => p.heading === "Real heading"));
});

test("every real article respects the rules", () => {
  const root = path.join(process.cwd(), "src/content/articles");
  const pillars = readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory());
  let articles = 0;
  let withTwo = 0;
  let withOne = 0;
  for (const pillar of pillars) {
    for (const file of readdirSync(path.join(root, pillar.name))) {
      if (!file.endsWith(".mdx")) continue;
      const { content } = matter(readFileSync(path.join(root, pillar.name, file), "utf8"));
      const r = insertArticleAdSlots(content, { maxPlacements: 2 });
      articles++;
      assert.ok(r.placements.length <= 2, `${pillar.name}/${file}: ${r.placements.length} placements`);
      if (r.placements.length === 2) withTwo++;
      if (r.placements.length === 1) withOne++;

      const lines = r.source.split("\n");
      lines.forEach((line, i) => {
        if (!line.startsWith("<AdSlot")) return;
        // Directly above a top-level H2 with blank lines around it.
        assert.equal(lines[i - 1], "", `${pillar.name}/${file}:${i} no blank line above slot`);
        assert.equal(lines[i + 1], "", `${pillar.name}/${file}:${i} no blank line below slot`);
        assert.match(lines[i + 2], /^## /, `${pillar.name}/${file}:${i} slot not above an H2`);
        // Not inside a fenced code block.
        const fences = lines.slice(0, i).filter((l) => /^(```|~~~)/.test(l.trim())).length;
        assert.equal(fences % 2, 0, `${pillar.name}/${file}:${i} slot inside a code fence`);
      });
      for (const p of r.placements) {
        assert.ok(p.wordsBefore >= 200, `${pillar.name}/${file}: slot with only ${p.wordsBefore} words above`);
        assert.ok(r.totalWords - p.wordsBefore >= 150, `${pillar.name}/${file}: slot above a stub section`);
      }
      // Slots are removable without changing anything else.
      assert.equal(r.source.replace(/\n\n<AdSlot placement="in-article-\d" \/>\n/g, ""), content.replace(/\r\n/g, "\n"));
    }
  }
  assert.ok(articles > 100, `expected the real corpus, saw ${articles}`);
  // Sanity: the rules should not be so strict that most articles get nothing.
  assert.ok(withTwo + withOne > articles * 0.7, `only ${withOne + withTwo}/${articles} articles got a slot`);
});

test("quote CTA never stacks under an ad slot: it moves to the next boundary", () => {
  const src = article([
    { heading: "One", body: words(300) },
    { heading: "Two", body: words(300) },
    { heading: "Three", body: words(300) },
    { heading: "Four", body: words(300) },
  ]);
  // Without ads the CTA takes the first boundary.
  const plain = insertQuoteCtaTag(src);
  assert.ok(plain.inserted);
  assert.match(plain.source, /\n\n<QuoteRequestCTA \/>\n\n## One\n/);

  // With ads on, the first boundary holds an ad, so the CTA goes one further.
  const withAds = insertArticleAdSlots(src, { maxPlacements: 2 }).source;
  const r = insertQuoteCtaTag(withAds);
  assert.ok(r.inserted);
  assert.match(r.source, /\n\n<QuoteRequestCTA \/>\n\n## Two\n/);
  const lines = r.source.split("\n").filter((l) => l.trim() !== "");
  lines.forEach((line, i) => {
    if (line !== "<QuoteRequestCTA />") return;
    assert.ok(!lines[i - 1].startsWith("<AdSlot"), "CTA directly under an ad slot");
    assert.ok(!lines[i + 1].startsWith("<AdSlot"), "CTA directly above an ad slot");
  });
  // The ad slots themselves did not move.
  assert.equal(r.source.replace(/\n\n<QuoteRequestCTA \/>\n/, ""), withAds);
});

test("inline quote form lands around the middle, not after the intro", () => {
  const src = article([
    { heading: "One", body: words(300) },
    { heading: "Two", body: words(300) },
    { heading: "Three", body: words(300) },
    { heading: "Four", body: words(300) },
  ]);
  // 1,450 words: the first boundary at or past 40% (580) is "Three" (850 above it).
  const r = insertInlineQuoteFormTag(src);
  assert.ok(r.inserted);
  assert.match(r.source, /\n\n<InlineQuoteSection \/>\n\n## Three\n/);
  assert.equal(r.source.match(/<InlineQuoteSection \/>/g)?.length, 1);
  assert.equal(r.source.replace(/\n\n<InlineQuoteSection \/>\n/, ""), src);
});

test("inline quote form keeps clear of safety blocks and ad slots", () => {
  const src = article([
    { heading: "One", body: words(300) },
    { heading: "Two", body: words(300) + "\n\n<SafetyWarning>\nShut the water off.\n</SafetyWarning>" },
    { heading: "Three", body: words(300) },
    { heading: "Four", body: words(300) },
  ]);
  const withAds = insertArticleAdSlots(src, { maxPlacements: 2 }).source;
  for (const s of [src, withAds]) {
    const r = insertInlineQuoteFormTag(s);
    assert.ok(r.inserted);
    const lines = r.source.split("\n").filter((l) => l.trim() !== "");
    const i = lines.indexOf("<InlineQuoteSection />");
    assert.ok(!/^<(\/?SafetyWarning|AdSlot)/.test(lines[i - 1]), `form under ${lines[i - 1]}`);
    assert.ok(!/^<(SafetyWarning|AdSlot)/.test(lines[i + 1]), `form above ${lines[i + 1]}`);
    assert.match(lines[i + 1], /^## /);
  }
});

test("inline quote form is not inserted when no boundary qualifies", () => {
  const src = article([{ heading: "Only", body: words(100) }], words(100));
  const r = insertInlineQuoteFormTag(src);
  assert.equal(r.inserted, false);
  assert.equal(r.source, src);
});

test("every inlineQuoteForm article gets the form once, above an H2", () => {
  const root = path.join(process.cwd(), "src/content/articles");
  let pages = 0;
  let placed = 0;
  for (const pillar of readdirSync(root, { withFileTypes: true }).filter((d) => d.isDirectory())) {
    for (const file of readdirSync(path.join(root, pillar.name))) {
      if (!file.endsWith(".mdx")) continue;
      const { data, content } = matter(readFileSync(path.join(root, pillar.name, file), "utf8"));
      if (data.inlineQuoteForm !== true) continue;
      pages++;
      const r = insertInlineQuoteFormTag(content);
      if (!r.inserted) continue;
      placed++;
      const lines = r.source.split("\n");
      const at = lines.flatMap((l, i) => (l === "<InlineQuoteSection />" ? [i] : []));
      assert.equal(at.length, 1, `${pillar.name}/${file}: form ${at.length} times`);
      assert.match(lines[at[0] + 2], /^## /, `${pillar.name}/${file}: form not above an H2`);
    }
  }
  assert.ok(pages >= 41, `expected at least 41 inline-form pages, saw ${pages}`);
  assert.equal(placed, pages, `only ${placed}/${pages} inline-form pages got a mid-article form`);
});

test("numbered series: consecutive members are recognised, plain numbers are not", () => {
  assert.ok(splitsNumberedSeries("Step 2: Slow the leak from the attic", "Step 3: Clear the roof edge from the ground"));
  assert.ok(splitsNumberedSeries("Cause 4: A dirty filter", "Cause 5: No fuel is reaching the furnace"));
  assert.ok(splitsNumberedSeries("Check 1", "Check 2"));
  assert.ok(splitsNumberedSeries("Step one: shut the valve", "Step two: open a tap"));
  assert.ok(splitsNumberedSeries("3. Vague, all-inclusive language", "4. \"Code upgrades\" that sound like scope creep"));
  assert.ok(!splitsNumberedSeries(null, "Step 1: Make it safe"));
  assert.ok(!splitsNumberedSeries("What not to do", "Step 1: Make it safe"));
  assert.ok(!splitsNumberedSeries("Step 3: Clear the roof edge", "What not to do"));
  assert.ok(!splitsNumberedSeries("Step 2: Drain", "Cause 3: Sediment"));
  assert.ok(!splitsNumberedSeries("The 5 warning signs", "The 6 warning signs"));
});

test("inline quote form never splits a numbered sequence in a synthetic article", () => {
  const src = article([
    { heading: "Step 1: Find the valve", body: words(300) },
    { heading: "Step 2: Drain it", body: words(300) },
    { heading: "Step 3: Refill it", body: words(300) },
    { heading: "Step 4: Test it", body: words(300) },
    { heading: "When to call a pro", body: words(300) },
  ]);
  // Without the rule the 40% target (700 of 1,750 words) is "Step 3".
  const r = insertInlineQuoteFormTag(src);
  assert.ok(r.inserted);
  assert.match(r.source, /\n\n<InlineQuoteSection \/>\n\n## When to call a pro\n/);
});

test("inline quote form falls back to the deepest boundary before a sequence that runs to the end", () => {
  const src = article([
    { heading: "Why it happens", body: words(300) },
    { heading: "Step 1: Find the valve", body: words(300) },
    { heading: "Step 2: Drain it", body: words(300) },
    { heading: "Step 3: Refill it", body: words(300) },
  ]);
  const r = insertInlineQuoteFormTag(src);
  assert.ok(r.inserted);
  assert.match(r.source, /\n\n<InlineQuoteSection \/>\n\n## Step 1: Find the valve\n/);
});

for (const [pillar, slug] of [
  ["advice", "ice-dam-leaking-into-house"],
  ["advice", "furnace-blowing-cold-air"],
] as const) {
  test(`${slug}: inline quote form is not placed inside the numbered sequence`, () => {
    const file = path.join(process.cwd(), "src/content/articles", pillar, `${slug}.mdx`);
    const { content } = matter(readFileSync(file, "utf8"));
    const withAds = insertArticleAdSlots(content, adPolicyForPillar(pillar)).source;
    for (const s of [content, withAds]) {
      const r = insertInlineQuoteFormTag(s);
      assert.ok(r.inserted, `${slug}: form not inserted`);
      const lines = r.source.split("\n");
      const at = lines.indexOf("<InlineQuoteSection />");
      const prevH = [...lines.slice(0, at)].reverse().find((l) => l.startsWith("## "));
      const nextH = lines.slice(at + 1).find((l) => l.startsWith("## "));
      assert.ok(prevH && nextH, `${slug}: form not between two H2s`);
      assert.ok(
        !splitsNumberedSeries(prevH.slice(3), nextH.slice(3)),
        `${slug}: form between "${prevH}" and "${nextH}"`
      );
      assert.doesNotMatch(nextH, /^## (Step|Cause) \d/, `${slug}: form lands above "${nextH}"`);
    }
  });
}

test("no quote box inside the body of Emergency Repairs pages", () => {
  assert.equal(allowsInBodyQuoteCta("emergency-repairs"), false);
  for (const pillar of [
    "diy-or-hire",
    "costs",
    "advice",
    "home-inspection-repairs",
    "senior-home-safety",
    "what-is-this",
  ] as const) {
    assert.equal(allowsInBodyQuoteCta(pillar), true, pillar);
  }
});

// The five pages given the form on 2026-12-22 (valve-near-water-heater was dropped: with ads on, the form landed under the gas-smell safety bullet), checked on the source as built
// with and without ads.
for (const [pillar, slug] of [
  ["advice", "water-leak-detection"],
  ["advice", "seized-water-shutoff-valve"],
  ["advice", "exterior-outlet-no-gfci"],
  ["diy-or-hire", "gfci-outlet"],
  ["costs", "electrician-hourly"],
] as const) {
  test(`${slug}: inline quote form sits between two sections, away from safety blocks`, () => {
    const file = path.join(process.cwd(), "src/content/articles", pillar, `${slug}.mdx`);
    const { data, content } = matter(readFileSync(file, "utf8"));
    assert.equal(data.inlineQuoteForm, true);
    for (const s of [content, insertArticleAdSlots(content, adPolicyForPillar(pillar)).source]) {
      const r = insertInlineQuoteFormTag(s);
      assert.ok(r.inserted, `${slug}: form not inserted`);
      const lines = r.source.split("\n").filter((l) => l.trim() !== "");
      const at = lines.indexOf("<InlineQuoteSection />");
      const prevH = lines.slice(0, at).findLast((l) => l.startsWith("## "));
      assert.match(lines[at + 1], /^## /);
      assert.ok(prevH && !splitsNumberedSeries(prevH.slice(3), lines[at + 1].slice(3)));
      assert.doesNotMatch(lines[at - 1], /^(<\/?SafetyWarning|<AdSlot|\d+[.)]\s)/, `${slug}: form under ${lines[at - 1]}`);
    }
  });
}

test("price-box button goes directly under the first price box, whatever its form", () => {
  const cases = [
    "<QuickAnswer>\nAbout $200.\n</QuickAnswer>",
    "<FairPriceChecker\n  job=\"x\"\n  low=\"1\"\n/>",
    "<CostEstimateBox low=\"1\" high=\"2\">\nNote.\n</CostEstimateBox>",
  ];
  for (const box of cases) {
    const src = `Intro.\n\n${box}\n\n<CostEstimateBox low="3" high="4" />\n\n## One\n\nBody.`;
    const r = insertPriceBoxCtaTag(src);
    assert.ok(r.inserted);
    assert.ok(r.source.includes(`${box}\n\n<PriceBoxQuoteCta />\n`), r.source);
    assert.equal(r.source.match(/<PriceBoxQuoteCta \/>/g)?.length, 1);
  }
  const plain = "Intro.\n\n## One\n\n<SafetyWarning>\nStop.\n</SafetyWarning>";
  assert.deepEqual(insertPriceBoxCtaTag(plain), { source: plain, inserted: false });
});

test("price-box button is for Repair Costs only", () => {
  assert.equal(allowsPriceBoxQuoteCta("costs"), true);
  for (const pillar of [
    "diy-or-hire",
    "advice",
    "home-inspection-repairs",
    "senior-home-safety",
    "emergency-repairs",
    "what-is-this",
  ] as const) {
    assert.equal(allowsPriceBoxQuoteCta(pillar), false, pillar);
  }
});

test("price-box button on real cost articles: above the first H2, never touching an ad or another quote box", () => {
  const dir = path.join(process.cwd(), "src/content/articles/costs");
  const without: string[] = [];
  for (const file of readdirSync(dir).filter((f) => f.endsWith(".mdx"))) {
    const { data, content } = matter(readFileSync(path.join(dir, file), "utf8"));
    const withAds = insertArticleAdSlots(content, adPolicyForPillar("costs")).source;
    const body = (data.inlineQuoteForm ? insertInlineQuoteFormTag(withAds) : insertQuoteCtaTag(withAds)).source;
    const r = insertPriceBoxCtaTag(body);
    if (!r.inserted) {
      without.push(file);
      continue;
    }
    const lines = r.source.split("\n").filter((l) => l.trim() !== "");
    const at = lines.indexOf("<PriceBoxQuoteCta />");
    assert.ok(at < lines.findIndex((l) => l.startsWith("## ")), `${file}: button below the first H2`);
    for (const n of [lines[at - 1], lines[at + 1]]) {
      assert.doesNotMatch(n, /^<(\/?SafetyWarning|AdSlot|QuoteRequestCTA|InlineQuoteSection)/, `${file}: button beside ${n}`);
    }
  }
  // These two state their price in plain text, so there is no box to sit under.
  assert.deepEqual(without.sort(), ["drywall-patch-cost.mdx", "handyman-hourly-rate.mdx"]);
});
