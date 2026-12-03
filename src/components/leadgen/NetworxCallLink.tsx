"use client";

import { track } from "@vercel/analytics";
import type { ReactNode } from "react";
import { NETWORX_CALL_NUMBER_TEL } from "@/lib/networx";

type NetworxCallLinkProps = {
  /** Where this link sits, for analytics, e.g. "article-costs", "get-quotes". */
  placement: string;
  className?: string;
  children: ReactNode;
};

/**
 * tel: link to the Networx referral line that records a `quote_call_click`
 * Vercel Web Analytics event (placement + page path only). Tracking is a
 * silent no-op when analytics is blocked and can never stop the call.
 */
export function NetworxCallLink({ placement, className = "", children }: NetworxCallLinkProps) {
  const handleClick = () => {
    try {
      track("quote_call_click", {
        placement,
        page: typeof window !== "undefined" ? window.location.pathname : "",
      });
    } catch {
      /* analytics must never break the call */
    }
  };

  return (
    <a href={`tel:${NETWORX_CALL_NUMBER_TEL}`} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
