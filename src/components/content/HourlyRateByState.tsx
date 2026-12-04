import {
  STATES,
  TIER_MULTIPLIERS,
  adjustRange,
  type StateCostTier,
} from "@/content/state-cost-data";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

type Props = {
  /** Trade name used in copy, e.g. "plumber". */
  trade?: string;
  /**
   * National hourly range the state figures are derived from. Passed as
   * strings because next-mdx-remote only reliably forwards string
   * attributes from MDX (see the CostMethodology registry note).
   */
  baseLow: string;
  baseHigh: string;
};

/**
 * "Hourly rate by state" lookup table for a national hourly-rate guide.
 *
 * Same honesty rules as StateCostTiers: the site has no state-level survey
 * data, so each row is the national range run through that state's cost
 * tier via adjustRange — the identical math the state cost pages use. The
 * difference from StateCostTiers is layout only: one row per state, with
 * the tier shown alongside, so a reader (or a "plumber hourly rate florida"
 * search) can find their state by name while still seeing that Florida
 * and Texas share a figure because they share a tier.
 */
export function HourlyRateByState({ trade = "plumber", baseLow, baseHigh }: Props) {
  const low = Number(baseLow);
  const high = Number(baseHigh);
  if (!Number.isFinite(low) || !Number.isFinite(high) || low <= 0 || high <= low) {
    return null;
  }
  const base = { low, high };
  const rows = [...STATES]
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((s) => ({ ...s, range: adjustRange(base, s.tier as StateCostTier) }));

  return (
    <div className="mt-5">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">
            Estimated {trade} hourly rate by state, derived from the national range of {usd(low)}–{usd(high)} per hour
          </caption>
          <thead>
            <tr className="border-b border-ink-300 text-left">
              <th scope="col" className="py-2 pr-4 font-semibold text-navy-900">State</th>
              <th scope="col" className="py-2 pr-4 font-semibold text-navy-900 whitespace-nowrap">
                Standard-hours rate
              </th>
              <th scope="col" className="py-2 font-semibold text-navy-900">Cost tier</th>
            </tr>
          </thead>
          <tbody className="text-ink-700">
            {rows.map((r) => (
              <tr key={r.slug} className="border-b border-ink-200">
                <th scope="row" className="py-2 pr-4 font-medium text-navy-900 whitespace-nowrap">
                  {r.name}
                </th>
                <td className="py-2 pr-4 whitespace-nowrap font-semibold text-navy-900">
                  {`${usd(r.range.low)}–${usd(r.range.high)}/hr`}
                </td>
                <td className="py-2 leading-relaxed">{TIER_MULTIPLIERS[r.tier].label}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-ink-600 leading-relaxed">
        These are estimates, not state survey data: the national {usd(low)}–{usd(high)}/hr range adjusted by each
        state&apos;s cost tier, so states in the same tier show the same figure. Rates are for a licensed
        journeyman during standard hours, before the service-call fee; the largest metros in a state usually
        price above the rest of it, and after-hours work runs 1.5–3× these figures. For a state not listed, use
        the national range.
      </p>
    </div>
  );
}
