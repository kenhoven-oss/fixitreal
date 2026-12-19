/**
 * When the AdSense loader script is allowed to start downloading.
 *
 * Google's loader and the consent-message script it pulls in cost about a
 * second of main-thread time on a mid-range phone (Lighthouse, 19 Dec 2026:
 * total blocking time ~1,000 ms on article pages with an ad, ~180 ms on
 * pages without). Loading it straight after hydration put that work in the
 * first seconds of every visit, including visits that never reach an ad.
 *
 * The gate below holds the loader back until the reader shows they are
 * using the page (first scroll, tap, key press or touch) or, failing that,
 * until the page has been open for a while. It opens once per browser tab
 * and stays open across client-side navigations.
 *
 * No DOM access at module scope, so the unit tests can drive it with a
 * plain EventTarget and a fake timer.
 */

/** Events that count as "the reader is using the page". */
export const AD_GATE_EVENTS = ["scroll", "pointerdown", "keydown", "touchstart"] as const;

/**
 * Fallback for a reader who never scrolls or taps: open the gate anyway
 * after this long. Long enough that the page is fully loaded and idle.
 */
export const AD_GATE_FALLBACK_MS = 10_000;

export type AdGate = {
  /** True once the gate has opened. */
  isOpen: () => boolean;
  /** Run `cb` when the gate opens (immediately if it already has). Returns an unsubscribe function. */
  whenOpen: (cb: () => void) => () => void;
};

type TimerHost = {
  setTimeout: (fn: () => void, ms: number) => unknown;
  clearTimeout: (id: never) => void;
};

/**
 * Build a gate that opens on the first interaction event dispatched on
 * `target`, or after `fallbackMs`, whichever comes first.
 */
export function createAdGate(
  target: Pick<EventTarget, "addEventListener" | "removeEventListener">,
  timers: TimerHost,
  fallbackMs: number = AD_GATE_FALLBACK_MS
): AdGate {
  let open = false;
  const waiting = new Set<() => void>();
  // Assigned once, after the listeners are attached.
  const timerRef: { id: unknown } = { id: undefined };

  const openGate = () => {
    if (open) return;
    open = true;
    for (const name of AD_GATE_EVENTS) target.removeEventListener(name, openGate, true);
    timers.clearTimeout(timerRef.id as never);
    const callbacks = [...waiting];
    waiting.clear();
    for (const cb of callbacks) {
      try {
        cb();
      } catch {
        // One failing ad unit must not stop the others.
      }
    }
  };

  for (const name of AD_GATE_EVENTS) {
    // Capture + passive: sees the event wherever it happens and never
    // delays scrolling.
    target.addEventListener(name, openGate, { capture: true, passive: true });
  }
  timerRef.id = timers.setTimeout(openGate, fallbackMs);

  return {
    isOpen: () => open,
    whenOpen: (cb) => {
      if (open) {
        cb();
        return () => {};
      }
      waiting.add(cb);
      return () => {
        waiting.delete(cb);
      };
    },
  };
}
