"use client";

import { useEffect, useRef } from "react";
import { track } from "@vercel/analytics";
import { MIN_VISIBLE_MS, isHalfVisible, partsViewProps } from "@/lib/analytics/tool-events";

/**
 * Fires `parts_block_view` once when the parts-search block it sits in has been at least half
 * visible for one second. It is the denominator for affiliate click-through rate. Renders an
 * empty, hidden marker. Sends the group id and page path only. See src/lib/analytics/tool-events.ts.
 */
export function PartsBlockViewBeacon({ group }: { group: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const marker = ref.current;
    const block = marker?.closest("aside") ?? marker?.parentElement;
    if (!block || typeof IntersectionObserver === "undefined") return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let fired = false;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) =>
          isHalfVisible({
            isIntersecting: e.isIntersecting,
            ratio: e.intersectionRatio,
            visibleHeight: e.intersectionRect.height,
            viewportHeight: window.innerHeight,
          }),
        );
        if (visible && !fired && timer === undefined) {
          timer = setTimeout(() => {
            fired = true;
            try {
              track("parts_block_view", partsViewProps({ group, page: window.location.pathname }));
            } catch {
              /* analytics must never break the page */
            }
            io.disconnect();
          }, MIN_VISIBLE_MS);
        } else if (!visible && timer !== undefined) {
          clearTimeout(timer);
          timer = undefined;
        }
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] },
    );
    io.observe(block);
    return () => {
      if (timer !== undefined) clearTimeout(timer);
      io.disconnect();
    };
  }, [group]);

  return <span ref={ref} hidden aria-hidden />;
}
