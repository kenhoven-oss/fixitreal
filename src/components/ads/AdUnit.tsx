"use client";

import { useEffect, useRef } from "react";
import { createAdGate, type AdGate } from "@/lib/ad-loader";

type AdUnitProps = {
  publisherId: string;
  slotId: string;
  scriptSrc: string;
  placement: string;
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

const LOADER_ID = "adsbygoogle-loader";

/** One gate per browser tab, shared by every ad unit and kept across client navigations. */
let sharedGate: AdGate | null = null;
function adGate(): AdGate {
  if (!sharedGate) sharedGate = createAdGate(window, window);
  return sharedGate;
}

/** Add the AdSense loader to the page once. Safe to call from every unit. */
function ensureLoader(scriptSrc: string) {
  if (document.getElementById(LOADER_ID)) return;
  const script = document.createElement("script");
  script.id = LOADER_ID;
  script.async = true;
  script.src = scriptSrc;
  script.crossOrigin = "anonymous";
  document.head.appendChild(script);
}

/**
 * One responsive AdSense display unit, requested lazily.
 *
 * - The adsbygoogle loader is NOT loaded with the page. It is added only
 *   after the reader first scrolls, taps or types (or after a 10-second
 *   fallback), and only once this unit is within ~2,000px of the viewport.
 *   Google's loader and consent script cost about a second of main-thread
 *   time on a phone, so visits that never reach an ad never pay for it
 *   (see src/lib/ad-loader.ts).
 * - The ad request itself (`adsbygoogle.push({})`) waits until the unit is
 *   within ~600px of the viewport. A push made before the loader arrives
 *   is queued on `window.adsbygoogle` and served when it loads.
 * - `<ins>` is rendered server-side (AdSense needs it in the DOM), and the
 *   wrapper in AdSlot reserves its height, so the request fills space that
 *   already exists instead of pushing content down.
 */
export function AdUnit({ publisherId, slotId, scriptSrc, placement }: AdUnitProps) {
  const ref = useRef<HTMLModElement>(null);
  const requested = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || requested.current) return;

    const request = () => {
      if (requested.current) return;
      // AdSense marks units it has already filled; never push twice.
      if (el.getAttribute("data-adsbygoogle-status")) {
        requested.current = true;
        return;
      }
      requested.current = true;
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch {
        // Ad blockers throw here; the reserved box simply stays empty.
      }
    };

    const gate = adGate();

    if (typeof IntersectionObserver === "undefined") {
      const cancel = gate.whenOpen(() => {
        ensureLoader(scriptSrc);
        request();
      });
      return cancel;
    }

    // Loader: once the reader is using the page AND this unit is getting close.
    let loaderObserver: IntersectionObserver | null = null;
    const cancelGate = gate.whenOpen(() => {
      loaderObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            loaderObserver?.disconnect();
            ensureLoader(scriptSrc);
          }
        },
        { rootMargin: "2000px 0px" }
      );
      loaderObserver.observe(el);
    });

    // Ad request: when the unit is about to scroll into view.
    const requestObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          requestObserver.disconnect();
          request();
        }
      },
      { rootMargin: "600px 0px" }
    );
    requestObserver.observe(el);

    return () => {
      cancelGate();
      loaderObserver?.disconnect();
      requestObserver.disconnect();
    };
  }, [scriptSrc]);

  return (
    <ins
      ref={ref}
      className="adsbygoogle"
      style={{ display: "block" }}
      data-ad-client={publisherId}
      data-ad-slot={slotId}
      data-ad-format="auto"
      data-full-width-responsive="false"
      data-placement={placement}
    />
  );
}
