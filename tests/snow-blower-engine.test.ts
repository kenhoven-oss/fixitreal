import { test } from "node:test";
import assert from "node:assert/strict";
import { MACHINES, BRANDS, SOURCES, brandsFor, getBrand } from "../src/lib/snow-blower/compat.ts";
import { SAFETY } from "../src/lib/snow-blower/safety.ts";
import { CAUSES } from "../src/lib/snow-blower/causes.ts";
import { SYMPTOMS } from "../src/lib/snow-blower/symptoms.ts";
import {
  symptomsFor,
  questionsFor,
  rankCauses,
  enumerateAnswers,
  stepsFor,
  redirectFor,
} from "../src/lib/snow-blower/engine.ts";
import { encodeState, decodeState } from "../src/lib/snow-blower/url-state.ts";

const POWERS = ["gas", "battery", "corded"] as const;

test("every cause references real sources and safety blocks", () => {
  for (const c of CAUSES) {
    assert.ok(c.sources.length >= 1, `${c.id} needs a source`);
    for (const s of c.sources) assert.ok(SOURCES.some((x) => x.id === s), `${c.id}: unknown source ${s}`);
    for (const s of c.safety) assert.ok(SAFETY[s], `${c.id}: unknown safety ${s}`);
  }
});

test("every cause has steps, a verify line and an if-not-fixed line", () => {
  for (const c of CAUSES) {
    for (const p of c.power) {
      assert.ok(stepsFor(c, p).length >= 2, `${c.id} has fewer than 2 steps for ${p}`);
    }
    assert.ok(c.verify.length > 10, `${c.id} verify`);
    assert.ok(c.ifNotFixed.length > 10, `${c.id} ifNotFixed`);
  }
});

test("symptom cause refs and redirects point at real things", () => {
  const ids = new Set(CAUSES.map((c) => c.id));
  const sym = new Set(SYMPTOMS.map((s) => s.id));
  for (const s of SYMPTOMS) {
    for (const r of s.causes) assert.ok(ids.has(r.causeId), `${s.id}: ${r.causeId}`);
    for (const r of s.redirects ?? []) {
      assert.ok(sym.has(r.to), `${s.id} redirect target ${r.to}`);
      const q = s.questions.find((x) => x.id === r.question);
      assert.ok(q?.options.some((o) => o.id === r.option), `${s.id} redirect option`);
    }
    for (const q of s.questions) {
      assert.ok(q.options.some((o) => o.id === "unsure"), `${s.id}/${q.id} needs Not sure`);
    }
  }
});

test("every machine has at least one symptom and every path yields causes", () => {
  for (const m of MACHINES) {
    const syms = symptomsFor(m.id);
    assert.ok(syms.length >= 1, `${m.id} has no symptoms`);
    for (const s of syms) {
      const qs = questionsFor(s, m.id);
      for (const a of enumerateAnswers(qs)) {
        if (redirectFor(s, a)) continue;
        const ranked = rankCauses(s.id, m.id, a);
        assert.ok(ranked.length >= 1, `${m.id}/${s.id} gave no causes for ${JSON.stringify(a)}`);
        assert.deepEqual(
          ranked.map((r) => r.position),
          ranked.map((_, i) => i + 1),
        );
      }
    }
  }
});

test("ranking is deterministic", () => {
  const a = rankCauses("wont-start-gas", "gas-two", { "q-fuel": "old" }).map((r) => r.cause.id);
  const b = rankCauses("wont-start-gas", "gas-two", { "q-fuel": "old" }).map((r) => r.cause.id);
  assert.deepEqual(a, b);
  assert.equal(a[0], "stale-fuel");
});

test("'Not sure' never removes a cause", () => {
  const base = rankCauses("wont-start-gas", "gas-two", {}).map((r) => r.cause.id);
  const unsure = rankCauses("wont-start-gas", "gas-two", {
    "q-sound": "unsure", "q-fuel": "unsure", "q-flood": "unsure", "q-start": "unsure",
  }).map((r) => r.cause.id);
  assert.deepEqual(unsure.sort(), base.sort());
});

test("electric-start cause appears only when electric start is chosen or unanswered", () => {
  const pull = rankCauses("wont-start-gas", "gas-two", { "q-start": "pull" }).map((r) => r.cause.id);
  assert.ok(!pull.includes("electric-start"));
  const el = rankCauses("wont-start-gas", "gas-two", { "q-start": "electric" }).map((r) => r.cause.id);
  assert.ok(el.includes("electric-start"));
});

test("shear pin and gearbox are not offered for single-stage machines", () => {
  for (const m of ["gas-single", "battery-single", "corded"] as const) {
    for (const s of symptomsFor(m)) {
      const ids = rankCauses(s.id, m, {}).map((r) => r.cause.id);
      assert.ok(!ids.includes("shear-pin"), `${m}/${s.id} shear-pin`);
      assert.ok(!ids.includes("gearbox"), `${m}/${s.id} gearbox`);
    }
  }
});

test("auger not turning: the clog check comes first until an answer points elsewhere", () => {
  for (const m of MACHINES) {
    if (!symptomsFor(m.id).some((s) => s.id === "auger-not-turning")) continue;
    assert.equal(rankCauses("auger-not-turning", m.id, {})[0].cause.id, "clog", m.id);
    assert.equal(rankCauses("auger-not-turning", m.id, { "q-which": "unsure" })[0].cause.id, "clog", m.id);
  }
  // One auger still turning points at that side's shear pin, so it moves up.
  assert.equal(rankCauses("auger-not-turning", "gas-two", { "q-which": "one" })[0].cause.id, "shear-pin");
});

test("two-auger options are hidden for single-stage machines", () => {
  const s = SYMPTOMS.find((x) => x.id === "auger-not-turning")!;
  const single = questionsFor(s, "gas-single")[0].options.map((o) => o.id);
  assert.ok(!single.includes("one") && !single.includes("impeller"));
  const two = questionsFor(s, "gas-two")[0].options.map((o) => o.id);
  assert.ok(two.includes("one") && two.includes("impeller"));
});

test("brand matrix is consistent and always has valid machines", () => {
  const types = new Set(MACHINES.map((m) => m.id));
  for (const b of BRANDS) {
    assert.ok(b.machines.length >= 1);
    for (const m of b.machines) assert.ok(types.has(m), `${b.id}: ${m}`);
    assert.equal(getBrand(b.id)?.id, b.id);
  }
  for (const m of MACHINES) {
    for (const b of brandsFor(m.id)) assert.ok(b.machines.includes(m.id));
  }
  // Only brands with a verified manual URL may claim one.
  for (const b of BRANDS) if (b.manualUrlVerified) assert.ok(b.supportUrl, `${b.id} verified but no URL`);
});

/* ---- safety wording ---- */

const HAND_CLEAR = /(reach|put|stick|use|clear|remove)[^.]{0,40}(with|using)? ?(your )?(hand|hands|finger|fingers|foot|feet)\b/i;

function allText(): { where: string; text: string }[] {
  const out: { where: string; text: string }[] = [];
  for (const c of CAUSES) {
    out.push({ where: `${c.id}.why`, text: c.why });
    c.steps.forEach((s, i) => out.push({ where: `${c.id}.step${i}`, text: s.text }));
    out.push({ where: `${c.id}.verify`, text: c.verify });
    out.push({ where: `${c.id}.ifNotFixed`, text: c.ifNotFixed });
  }
  return out;
}

test("no step tells the user to clear an auger or chute by hand", () => {
  for (const { where, text } of allText()) {
    const negated = /\b(never|not|do not|don't|keep your hands off|keep hands)\b/i.test(text);
    if (HAND_CLEAR.test(text)) assert.ok(negated, `${where}: ${text}`);
  }
});

test("'bolt' only appears in a warning against it", () => {
  for (const { where, text } of allText()) {
    if (/\bbolts?\b/i.test(text)) assert.match(text, /\b(never|not|do not)\b/i, where);
  }
});

test("no step suggests bypassing a switch, key or interlock", () => {
  for (const { where, text } of allText()) {
    if (/\b(bypass|jump|tape)\b/i.test(text)) assert.match(text, /\b(do not|never)\b/i, where);
  }
});

test("service steps call for power-down before any work on the machine", () => {
  for (const c of CAUSES) {
    if (!c.safety.some((s) => s.startsWith("service-")) || c.who === "pro") continue;
    for (const p of c.power) {
      const steps = stepsFor(c, p);
      const first = steps.find((s) => /power down first|power the machine down/i.test(s.text));
      assert.ok(first, `${c.id}/${p} lacks a power-down step`);
    }
  }
});

test("cause text makes no probability or percentage claims", () => {
  for (const { where, text } of allText()) {
    assert.ok(!/\b\d+\s?%/.test(text) || /E\d+|ethanol/i.test(text), `${where}: ${text}`);
    assert.ok(!/\b(most likely|usually the cause|always|guaranteed)\b/i.test(text), `${where}: ${text}`);
  }
});

test("URL state round-trips and rejects junk", () => {
  const s = { machine: "gas-two" as const, brand: "toro", symptom: "wont-start-gas", answers: { "q-fuel": "old" } };
  assert.deepEqual(decodeState("#" + encodeState(s)), s);
  const junk = decodeState("#m=nope&b=zzz&s=x&q-fuel=old");
  assert.deepEqual(junk, { answers: {} });
  const bad = decodeState("#s=wont-start-gas&q-fuel=<script>");
  assert.deepEqual(bad.answers, {});
});

test("POWERS covered by at least one symptom each", () => {
  for (const p of POWERS) assert.ok(SYMPTOMS.some((s) => s.power.includes(p)));
});

/* ---- auger not turning: check order (owner-approved 2026-12-18) ---- */

const augerOrder = (m: Parameters<typeof rankCauses>[1], which?: string) =>
  rankCauses("auger-not-turning", m, which ? { "q-which": which } : {}).map((r) => r.cause.id);

test("auger not turning: ice is checked before shear pins, clog stays first", () => {
  const full = ["clog", "frozen-auger", "shear-pin", "drive-belt", "gearbox"];
  assert.deepEqual(augerOrder("gas-two"), full);
  assert.deepEqual(augerOrder("gas-two", "unsure"), full);
  assert.deepEqual(augerOrder("gas-three"), full);
  assert.deepEqual(augerOrder("battery-two"), full);
  for (const m of ["gas-single", "battery-single", "corded"] as const) {
    assert.deepEqual(augerOrder(m), ["clog", "frozen-auger", "drive-belt"], m);
  }
});

test("auger not turning: order for each answer", () => {
  assert.deepEqual(augerOrder("gas-two", "none"), ["clog", "frozen-auger", "drive-belt", "shear-pin", "gearbox"]);
  assert.deepEqual(augerOrder("gas-two", "one"), ["shear-pin", "clog", "frozen-auger", "drive-belt", "gearbox"]);
  assert.deepEqual(augerOrder("gas-two", "bang"), ["clog", "shear-pin", "frozen-auger", "drive-belt", "gearbox"]);
  assert.deepEqual(augerOrder("gas-two", "impeller"), ["clog", "shear-pin", "gearbox", "frozen-auger", "drive-belt"]);
  // Only one auger turning still puts that side's shear pin first, on every machine that has two augers.
  for (const m of ["gas-two", "gas-three", "battery-two"] as const) assert.equal(augerOrder(m, "one")[0], "shear-pin", m);
});

test("corded machines get the frozen-auger check with the unplug step and its warnings", () => {
  const ranked = rankCauses("auger-not-turning", "corded", {});
  const frozen = ranked.find((r) => r.cause.id === "frozen-auger");
  assert.ok(frozen, "frozen-auger missing for corded");
  const steps = stepsFor(frozen.cause, "corded").map((s) => s.text);
  assert.ok(steps.some((t) => /unplug the cord/i.test(t)), "no unplug step");
  assert.ok(!steps.some((t) => /spark plug wire off|remove the battery pack/i.test(t)), "another power's step shown");
  assert.ok(frozen.cause.safety.includes("service-corded"));
  assert.ok(frozen.cause.safety.includes("clog"));
});

test("start and clog wording fixes", () => {
  const start = CAUSES.find((c) => c.id === "start-controls")!;
  const primer = start.steps.map((s) => s.text).find((t) => /primer/i.test(t))!;
  assert.match(primer, /Toro's Power Max 38606 manual says 3/);
  assert.match(primer, /Use only the starting routine in your manual/);
  assert.doesNotMatch(primer, /Husqvarna|two\)/);
  assert.equal(start.ifNotFixed, "Go on to the fuel check.");
  const clog = CAUSES.find((c) => c.id === "clog")!;
  assert.ok(clog.steps.some((s) => s.text.startsWith("Reconnect the spark plug wire, battery or cord, then restart outdoors following your manual.")));
  assert.ok(!clog.steps.some((s) => /then restart\. .*restart/i.test(s.text) || /Reconnect or restart/.test(s.text)));
});

test("no cause text claims what is most common", () => {
  for (const { where, text } of allText()) {
    assert.ok(!/\bnext most common\b/i.test(text), `${where}: ${text}`);
  }
});

/* ---- sources the site could not read (removed 2026-12-18) ---- */

const UNREAD = /manualslib|shopjoe|snow ?joe|fix\.com|sears|webarchive/i;

test("no source link points at a page the site could not read", () => {
  for (const s of SOURCES) assert.doesNotMatch(`${s.label} ${s.url}`, UNREAD, s.id);
  assert.equal(SOURCES.find((s) => s.id === "toro-manual-38606")?.url, "https://www.toro.com/getpub/42056");
  assert.match(SOURCES.find((s) => s.id === "cubcadet-shear-pins")!.url, /^https:\/\/www\.cubcadet\.ca\//);
});

test("no check, warning or brand note names an unread source", () => {
  for (const { where, text } of allText()) assert.doesNotMatch(text, UNREAD, where);
  for (const b of Object.values(SAFETY)) for (const l of b.lines) assert.doesNotMatch(l, UNREAD, b.id);
  for (const b of BRANDS) for (const n of b.notes ?? []) assert.doesNotMatch(n.text, UNREAD, b.id);
});

test("every listed source is used, and every safety block cites a source", () => {
  const used = new Set<string>([
    ...CAUSES.flatMap((c) => c.sources),
    ...Object.values(SAFETY).flatMap((b) => b.sources),
    ...BRANDS.flatMap((b) => (b.notes ?? []).map((n) => n.source)),
  ]);
  for (const s of SOURCES) assert.ok(used.has(s.id), `${s.id} is listed but unused`);
  for (const b of Object.values(SAFETY)) {
    assert.ok(b.sources.length >= 1, `${b.id} has no source`);
    for (const s of b.sources) assert.ok(SOURCES.some((x) => x.id === s), `${b.id}: unknown source ${s}`);
  }
});

test("the gearbox check is labelled as our judgment", () => {
  const gearbox = CAUSES.find((c) => c.id === "gearbox")!;
  assert.match(gearbox.why, /our judgment, not a manufacturer's statement/i);
});
