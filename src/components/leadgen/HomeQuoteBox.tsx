import Link from "next/link";
import { quotePageVisible } from "@/lib/networx";
import { HomeQuotePicker } from "@/components/leadgen/HomeQuotePicker";
import { NetworxCallLine } from "@/components/leadgen/NetworxCallLine";
import { TcpaConsent } from "@/components/leadgen/TcpaConsent";

const linkClass = "text-navy-700 hover:text-navy-900 underline decoration-amber-500";

/**
 * Homepage quote box: a job picker first, then the Networx form in place
 * (docs/HOME_QUOTE_BOX_BUILD_PLAN.md, 2026-12-25).
 *
 * In production it renders only while the Networx form is on. Preview and
 * local builds always render it so it can be reviewed; with the form off,
 * NetworxQuoteForm shows its own placeholder.
 *
 * The consent text and call line are rendered here, on the server, and handed
 * to the client picker as nodes. The picker shows them, with the form, only
 * after the visitor presses the button. Copy is governed by the Networx MSA
 * Exhibit A (scripts/check-networx-copy.mjs, strict surface).
 *
 * NetworxQuoteForm supports one form per page: never render this on a page
 * that already has one.
 */
export function HomeQuoteBox() {
  if (!quotePageVisible()) return null;

  return (
    <HomeQuotePicker
      intro={
        <p className="text-ink-700 leading-relaxed">
          <Link href="/get-quotes" className={linkClass}>
            How the matching works
          </Link>
          {" · "}
          <Link href="/affiliate-disclosure" className={linkClass}>
            affiliate disclosure
          </Link>
          . Compare the bids like any others and{" "}
          <Link href="/contractor-red-flags" className={linkClass}>
            check license, insurance and references yourself
          </Link>{" "}
          before signing.
        </p>
      }
      consent={<TcpaConsent action="clicking the submit button in the form above" className="mt-4" />}
      callLine={<NetworxCallLine placement="home-quote-box-call" className="mt-6 border-t border-ink-200 pt-5" />}
    />
  );
}
