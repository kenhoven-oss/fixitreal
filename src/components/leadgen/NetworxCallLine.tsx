import { NETWORX_CALL_NUMBER_DISPLAY, networxCallsEnabled } from "@/lib/networx";
import { NetworxCallLink } from "@/components/leadgen/NetworxCallLink";

type NetworxCallLineProps = {
  /** Analytics label for where this sits. */
  placement: string;
  /** "dark" inside the navy quote CTA box, "light" on paper backgrounds. */
  tone?: "dark" | "light";
  className?: string;
};

/**
 * "Prefer to talk?" line with the Networx referral phone number.
 *
 * Networx's one requirement (Josh Zlotnick, 2026-12-03): the caller must be
 * told they are calling a referral service, not a home improvement pro. That
 * statement sits in the same sentence as the number and must stay there —
 * never move it behind a link or into a footnote. The referral-fee note is
 * the FTC disclosure for the call and also stays adjacent.
 *
 * Copy is checked by scripts/check-networx-copy.mjs (strict surface): no
 * screening/licensing claims, no urgency or scare language.
 *
 * Renders nothing when NEXT_PUBLIC_NETWORX_CALLS=off.
 */
export function NetworxCallLine({ placement, tone = "light", className = "" }: NetworxCallLineProps) {
  if (!networxCallsEnabled()) return null;

  const dark = tone === "dark";
  const body = dark ? "text-navy-100" : "text-ink-700";
  const small = dark ? "text-navy-200" : "text-ink-600";
  const link = dark
    ? "font-bold !text-amber-300 hover:!text-amber-200 underline decoration-amber-500 whitespace-nowrap"
    : "font-bold text-navy-800 hover:text-navy-900 underline decoration-amber-500 whitespace-nowrap";

  return (
    <div className={className}>
      <p className={`text-base leading-relaxed ${body}`}>
        Prefer to talk it through? Call{" "}
        <NetworxCallLink placement={placement} className={link}>
          {NETWORX_CALL_NUMBER_DISPLAY}
        </NetworxCallLink>{" "}
        (answered 24/7).
      </p>
      <p className={`mt-1 text-xs leading-relaxed ${small}`}>
        This number reaches Networx, a contractor referral service — not a contractor or home improvement company.
        Networx connects you with local contractors in its network, and FixItReal earns a referral fee for the call.
      </p>
    </div>
  );
}
