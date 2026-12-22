import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildMetadata } from "@/lib/metadata";
import {
  STATES,
  STATE_COST_GUIDES,
  TIER_MULTIPLIERS,
  STATE_COST_UPDATED,
  adjustRange,
  type StateCostTier,
} from "@/content/state-cost-data";
import { site } from "@/content/site";
import tradeWages from "@/content/trade-wages-2025.generated.json";
import { TRADE_WAGE_REPORT_UPDATED, wageIndex } from "@/content/trade-wage-report";

export const metadata = buildMetadata({
  title: "2026 State Repair Cost Index: where home repairs cost the most",
  description:
    `Compare modeled home repair costs in ${STATES.length} states and official May 2025 electrician and plumber wages for all 50 states and D.C. Download the data.`,
  path: "/reports/2026-state-repair-cost-index",
});

/** Index = midpoint of the tier's multiplier band, national average = 100. */
function tierIndex(tier: StateCostTier): number {
  const m = TIER_MULTIPLIERS[tier];
  return Math.round(((m.low + m.high) / 2) * 100);
}

const plumber = STATE_COST_GUIDES.find((g) => g.slug === "plumber-service-call")!;
const waterHeater = STATE_COST_GUIDES.find(
  (g) => g.slug === "water-heater-replacement"
)!;

export default function StateRepairCostIndexPage() {
  const ranked = [...STATES].sort((a, b) => {
    const d = tierIndex(b.tier) - tierIndex(a.tier);
    return d !== 0 ? d : a.name.localeCompare(b.name);
  });

  // Shared rank within a tier (1, 1, 1, 4, 4, ... style ranking).
  // Built with a fold rather than by mutating a closure variable during
  // map(): the lint rule is right that reassigning across a render is a
  // footgun, and this is equivalent without the mutable state.
  const rows = ranked.reduce<
    Array<{ state: (typeof ranked)[number]; rank: number }>
  >((acc, s, i) => {
    const prev = acc[acc.length - 1];
    const rank = prev && prev.state.tier === s.tier ? prev.rank : i + 1;
    acc.push({ state: s, rank });
    return acc;
  }, []);

  const premiumStates = ranked.filter((s) => s.tier === "premium");
  const lowStates = ranked.filter((s) => s.tier === "low");
  const spreadLow = tierIndex("low");
  const spreadHigh = tierIndex("premium");
  const wageRows = [tradeWages.national, ...tradeWages.areas];
  const highestElectrician = tradeWages.areas.reduce((a, b) => a.electrician > b.electrician ? a : b);
  const lowestElectrician = tradeWages.areas.reduce((a, b) => a.electrician < b.electrician ? a : b);
  const highestPlumber = tradeWages.areas.reduce((a, b) => a.plumber > b.plumber ? a : b);
  const lowestPlumber = tradeWages.areas.reduce((a, b) => a.plumber < b.plumber ? a : b);

  return (
    <>
      <Section padding="md" size="md">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            { name: "Repair Costs", href: "/costs" },
            {
              name: "2026 State Repair Cost Index",
              href: "/reports/2026-state-repair-cost-index",
            },
          ]}
        />
      </Section>

      <Section padding="sm" size="md">
        <p className="text-sm text-ink-600">
          FixItReal data report · Report updated{" "}
          {new Date(TRADE_WAGE_REPORT_UPDATED + "T00:00:00Z").toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
            timeZone: "UTC",
          })} · Cost model reviewed{" "}
          {new Date(STATE_COST_UPDATED + "T00:00:00").toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })}
        </p>
        <h1 className="mt-2 font-serif text-4xl md:text-5xl text-navy-900 leading-tight">
          2026 State Repair Cost Index
        </h1>
        <p className="mt-5 text-lg text-ink-700 leading-relaxed">
          The same repair does not cost the same everywhere. Using our
          state-level labor tiers, our modeled cost index ranges from roughly{" "}
          <strong>
            {spreadLow} to {spreadHigh}
          </strong>{" "}
          on an index where the national baseline is 100. In dollars: our model
          estimates that a standard water heater swap starts around $
          {adjustRange(
            { low: waterHeater.base.low, high: waterHeater.base.high },
            "low"
          ).low.toLocaleString()}{" "}
          in the lowest-cost tier and around $
          {adjustRange(
            { low: waterHeater.base.low, high: waterHeater.base.high },
            "premium"
          ).low.toLocaleString()}{" "}
          in the highest-cost tier. These are modeled estimates, not observed
          contractor quotes. See the{" "}
          <a href="#trade-wage-comparison" className="underline">official wage comparison</a>
          {" "}below for a separate measure of regional labor markets.
        </p>

        <div className="mt-8 space-y-4 text-ink-800 leading-relaxed">
          <section>
            <h2 className="font-serif text-2xl text-navy-900">Key findings</h2>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>
                <strong>
                  {premiumStates.map((s) => s.name).join(", ")}
                </strong>{" "}
                are in the highest modeled cost tier (
                {spreadHigh} vs. the national baseline of 100). The model
                scales national repair ranges by 30–60% in that tier; actual
                quotes can differ.
              </li>
              <li>
                <strong>{lowStates.map((s) => s.name).join(", ")}</strong> sit
                at the low end ({spreadLow}); the modeled ranges use multipliers
                15–30% below the national baseline.
              </li>
              <li>
                The spread matters most on labor-heavy small jobs. A{" "}
                <Link href="/costs/plumber-service-call">
                  plumber service call
                </Link>{" "}
                includes a service charge and labor; payroll wages are one
                input to a contractor&apos;s quote. On equipment-heavy jobs like a{" "}
                <Link href="/costs/water-heater-replacement">
                  water heater replacement
                </Link>
                , equipment and permit costs can also vary by location.
              </li>
              <li>
                A high-cost state is not a license for any price. Even in{" "}
                {premiumStates[0]?.name}, a standard like-for-like water
                heater swap quoted above roughly 1.6× the national high
                deserves a{" "}
                <Link href="/advice/three-contractor-quotes">
                  competing quote
                </Link>
                .
              </li>
            </ul>
          </section>

          <section className="mt-8">
            <h2 className="font-serif text-2xl text-navy-900">
              The modeled repair cost index: {STATES.length} selected states, ranked
            </h2>
            <p className="mt-3">
              Index 100 = national baseline in our cost model. Example ranges show
              our state-adjusted estimates for a standard{" "}
              {plumber.jobDescription} and a {waterHeater.jobDescription}.
              State links go to the full state cost guides.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-ink-300 text-left">
                    <th className="py-2 pr-4 font-semibold text-navy-900">#</th>
                    <th className="py-2 pr-4 font-semibold text-navy-900">
                      State
                    </th>
                    <th className="py-2 pr-4 font-semibold text-navy-900">
                      Index
                    </th>
                    <th className="py-2 pr-4 font-semibold text-navy-900">
                      Labor market
                    </th>
                    <th className="py-2 pr-4 font-semibold text-navy-900">
                      Plumber service call
                    </th>
                    <th className="py-2 font-semibold text-navy-900">
                      Water heater swap
                    </th>
                  </tr>
                </thead>
                <tbody className="text-ink-700">
                  {rows.map(({ state, rank: r }) => {
                    const p = adjustRange(
                      { low: plumber.base.low, high: plumber.base.high },
                      state.tier
                    );
                    const w = adjustRange(
                      {
                        low: waterHeater.base.low,
                        high: waterHeater.base.high,
                      },
                      state.tier
                    );
                    return (
                      <tr key={state.slug} className="border-b border-ink-200">
                        <td className="py-2 pr-4">{r}</td>
                        <td className="py-2 pr-4">
                          <Link
                            href={`/costs/plumber-service-call/${state.slug}`}
                            className="text-navy-700 hover:text-navy-900 underline decoration-amber-500"
                          >
                            {state.name}
                          </Link>
                        </td>
                        <td className="py-2 pr-4 font-medium text-navy-900">
                          {tierIndex(state.tier)}
                        </td>
                        <td className="py-2 pr-4">
                          {TIER_MULTIPLIERS[state.tier].label}
                        </td>
                        <td className="py-2 pr-4">
                          ${p.low}–${p.high}
                        </td>
                        <td className="py-2">
                          ${w.low.toLocaleString()}–${w.high.toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-serif text-2xl text-navy-900">Methodology</h2>
            <p className="mt-3">
              Each state is assigned to one of four labor-cost tiers
              using editorial approximations of regional trade labor costs,
              expressed as a multiplier band against national base ranges: low (~0.7–0.85×), mid (~0.9–1.1×), high
              (~1.1–1.3×), and premium (~1.3–1.6×). The index value is the
              midpoint of each band, scaled so the national average equals
              100. Example dollar ranges apply those bands to the national
              base ranges from our cost guides. These are estimates, labeled
              as such everywhere they appear: high-cost metros within a state
              can exceed the band and rural areas can fall below it. Full
              detail on how we build every number:{" "}
              <Link href="/about/methodology">our methodology</Link>. The model covers{" "}
              {STATES.length} selected states. The separate wage table below
              covers all 50 states and Washington, D.C.; it does not change
              the modeled repair prices above.
            </p>
          </section>

          <section className="mt-8" id="trade-wage-comparison">
            <h2 className="font-serif text-2xl text-navy-900">
              Electrician and plumber wages by state: May 2025 BLS data
            </h2>
            <p className="mt-3">
              The U.S. Bureau of Labor Statistics (BLS) publishes hourly
              pay estimates for workers, not the hourly rate charged to a
              homeowner. In {tradeWages.period}, the national median was
              <strong> ${tradeWages.national.electrician.toFixed(2)} per hour</strong> for
              electricians and <strong>${tradeWages.national.plumber.toFixed(2)} per hour</strong> for
              plumbers, pipefitters and steamfitters. The median is the
              midpoint of estimated employee wages.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-ink-200 bg-ink-50 p-4">
                <p className="text-sm font-semibold text-navy-900">Electrician median range</p>
                <p className="mt-1 font-serif text-2xl text-navy-900">
                  ${lowestElectrician.electrician.toFixed(2)}–${highestElectrician.electrician.toFixed(2)}/hr
                </p>
                <p className="mt-1 text-sm">{lowestElectrician.area} to {highestElectrician.area}</p>
              </div>
              <div className="rounded-lg border border-ink-200 bg-ink-50 p-4">
                <p className="text-sm font-semibold text-navy-900">Plumber, pipefitter and steamfitter median range</p>
                <p className="mt-1 font-serif text-2xl text-navy-900">
                  ${lowestPlumber.plumber.toFixed(2)}–${highestPlumber.plumber.toFixed(2)}/hr
                </p>
                <p className="mt-1 text-sm">{lowestPlumber.area} to {highestPlumber.area}</p>
              </div>
            </div>
            <p className="mt-4">
              The comparison includes all 50 states and the District of
              Columbia. Each wage index is the area&apos;s reported median divided
              by the corresponding U.S. median, multiplied by 100 and rounded
              to the nearest integer. An index of 120 means the median wage is
              about 20% above the national median for that occupation.
              Unlike the repair cost index above, these comparisons use the
              published wage estimates directly.
            </p>
            <p className="mt-4">
              <a
                href="/downloads/trade-wages-may-2025.csv"
                download
                className="inline-flex items-center rounded-md border border-navy-700 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-ink-50"
              >
                Download wage data (52 areas, CSV)
              </a>
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm" id="trade-wage-table">
                <caption className="pb-2 text-left text-sm text-ink-600">
                  Median gross hourly employee wages in USD; wage index
                  relative to the U.S. median (100), not a contractor rate.
                </caption>
                <thead>
                  <tr className="border-b border-ink-300 text-navy-900">
                    <th scope="col" className="py-2 pr-3">State / area</th>
                    <th scope="col" className="py-2 pr-3">Electricians<br />Wage (index)</th>
                    <th scope="col" className="py-2">Plumbers, pipefitters and steamfitters<br />Wage (index)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink-200">
                  {wageRows.map((row) => (
                    <tr key={row.abbr} className={row.abbr === "US" ? "bg-ink-50 font-semibold" : undefined}>
                      <th scope="row" className="py-2 pr-3 text-navy-900 font-medium">{row.area}</th>
                      <td className="py-2 pr-3 tabular-nums">${row.electrician.toFixed(2)} ({wageIndex(row.electrician, tradeWages.national.electrician)})</td>
                      <td className="py-2 tabular-nums">${row.plumber.toFixed(2)} ({wageIndex(row.plumber, tradeWages.national.plumber)})</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-ink-600">
              <strong>Source and limitations:</strong>{" "}
              <a href={tradeWages.tableUrl} className="underline">
                BLS May 2025 Occupational Employment and Wage Statistics (OEWS)
              </a>
              ,{" "}
              <a href={tradeWages.stateArchive.url} className="underline">state data</a>
              {" "}and{" "}
              <a href={tradeWages.nationalArchive.url} className="underline">national data</a>
              . We extracted the hourly median (H_MEDIAN) for SOC 47-2111
              and 47-2152, across industries.{" "}
              <a href={tradeWages.methodsUrl} className="underline">BLS survey methods</a>
              {" "}exclude self-employed workers and employer benefit costs.
              These data are estimates of employee wages; they are not
              limited to residential repair work and cannot establish what a
              particular contractor will charge. The service-call and project
              price model above has not been recalibrated using these figures.
            </p>
            <p className="mt-3">
              For what homeowners are typically charged, see our
              {" "}<Link href="/costs/electrician-service-call" className="underline">electrician service call cost</Link>
              {" "}and{" "}<Link href="/costs/plumber-service-call" className="underline">plumber service call cost</Link>
              {" "}guides, which distinguish the visit from the repair.
            </p>
          </section>

          <section className="mt-8">
            <h2 className="font-serif text-2xl text-navy-900">
              Using this data
            </h2>
            <p className="mt-3">
              Journalists, researchers, and publishers are welcome to cite
              this index with attribution and a link:{" "}
              <em>
                &ldquo;Source: FixItReal 2026 State Repair Cost Index,{" "}
                {site.url}/reports/2026-state-repair-cost-index&rdquo;
              </em>
              . For questions about the data or state-level detail, contact{" "}
              <a
                href={`mailto:${site.contactEmail}?subject=State%20Repair%20Cost%20Index`}
                className="text-navy-700 hover:text-navy-900 underline decoration-amber-500"
              >
                {site.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}
