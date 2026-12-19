/**
 * The gate that holds the AdSense loader back until the reader uses the
 * page. Invariants: nothing fires before an interaction or the fallback,
 * it opens exactly once, and it cleans up after itself.
 *
 *   npm run test:unit
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { createAdGate, AD_GATE_EVENTS, AD_GATE_FALLBACK_MS } from "../src/lib/ad-loader.ts";

function fakeTimers() {
  let pending: { fn: () => void; ms: number } | null = null;
  let cleared = 0;
  return {
    host: {
      setTimeout: (fn: () => void, ms: number) => {
        pending = { fn, ms };
        return 1;
      },
      clearTimeout: () => {
        cleared++;
        pending = null;
      },
    },
    fire: () => pending?.fn(),
    delay: () => pending?.ms,
    cleared: () => cleared,
  };
}

test("stays closed until the reader interacts", () => {
  const target = new EventTarget();
  const timers = fakeTimers();
  const gate = createAdGate(target, timers.host);
  let calls = 0;
  gate.whenOpen(() => calls++);
  assert.equal(gate.isOpen(), false);
  assert.equal(calls, 0);
  assert.equal(timers.delay(), AD_GATE_FALLBACK_MS);
});

for (const name of AD_GATE_EVENTS) {
  test(`opens on the first ${name}`, () => {
    const target = new EventTarget();
    const timers = fakeTimers();
    const gate = createAdGate(target, timers.host);
    let calls = 0;
    gate.whenOpen(() => calls++);
    target.dispatchEvent(new Event(name));
    assert.equal(gate.isOpen(), true);
    assert.equal(calls, 1);
  });
}

test("opens only once, and cancels the fallback timer", () => {
  const target = new EventTarget();
  const timers = fakeTimers();
  const gate = createAdGate(target, timers.host);
  let calls = 0;
  gate.whenOpen(() => calls++);
  target.dispatchEvent(new Event("scroll"));
  target.dispatchEvent(new Event("scroll"));
  target.dispatchEvent(new Event("keydown"));
  timers.fire();
  assert.equal(calls, 1);
  assert.equal(timers.cleared(), 1);
});

test("fallback timer opens the gate without any interaction", () => {
  const target = new EventTarget();
  const timers = fakeTimers();
  const gate = createAdGate(target, timers.host, 5000);
  let calls = 0;
  gate.whenOpen(() => calls++);
  assert.equal(timers.delay(), 5000);
  timers.fire();
  assert.equal(gate.isOpen(), true);
  assert.equal(calls, 1);
});

test("a callback added after opening runs at once", () => {
  const target = new EventTarget();
  const gate = createAdGate(target, fakeTimers().host);
  target.dispatchEvent(new Event("pointerdown"));
  let calls = 0;
  gate.whenOpen(() => calls++);
  assert.equal(calls, 1);
});

test("an unsubscribed callback never runs", () => {
  const target = new EventTarget();
  const gate = createAdGate(target, fakeTimers().host);
  let calls = 0;
  const cancel = gate.whenOpen(() => calls++);
  cancel();
  target.dispatchEvent(new Event("scroll"));
  assert.equal(calls, 0);
});

test("one failing callback does not stop the others", () => {
  const target = new EventTarget();
  const gate = createAdGate(target, fakeTimers().host);
  let calls = 0;
  gate.whenOpen(() => {
    throw new Error("ad blocker");
  });
  gate.whenOpen(() => calls++);
  target.dispatchEvent(new Event("touchstart"));
  assert.equal(calls, 1);
});
