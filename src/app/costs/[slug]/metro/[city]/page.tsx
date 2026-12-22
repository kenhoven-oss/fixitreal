import { QuoteRequestCTA } from "@/components/marketing/QuoteRequestCTA";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { FairPriceChecker } from "@/components/content/FairPriceChecker";
import { ContractorRedFlagsBlock } from "@/components/content/ContractorRedFlagsBlock";
import { DiyAlternative } from "@/components/content/DiyAlternative";
import { LocalPriceMethodology } from "@/components/content/LocalPriceMethodology";
import { LocalLicensing } from "@/components/content/LocalLicensing";
import { LocalPermits } from "@/components/content/LocalPermits";
import { getStateLicensing, tradeForGuide } from "@/content/state-licensing";
import { notesForTrade } from "@/lib/local-notes";
import { buildMetadata } from "@/lib/metadata";
import { jsonLdScript, articleSchema, faqSchema } from "@/lib/jsonld";
import { buildLocalCostModel } from "@/lib/local-cost-page";
import { DEFAULT_INCLUDED_MINUTES } from "@/lib/service-call-math";
import {
  STATE_COST_GUIDES,
  getGuideBySlug,
  getStateByslug,
} from "@/content/state-cost-data";
import {
  CITIES,
  METRO_COST_UPDATED,
  METRO_COST_PUBLISHED,
  getAllCityCostParams,
  getCityBySlug,
  getLocalDetail,
  isCityGuideIndexable,
} from "@/content/city-cost-data";
import { kenHoven } from "@/content/authors/ken-hoven";
import { getIndexedMetroLinks, getIndexedMetroLinkForCity } from "@/lib/indexed-metro-links";

type Params = Promise<{ slug: string; city: string }>;

export function generateStaticParams() {
  return getAllCityCostParams();
}

function capitalize(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

const REVIEWED_LABEL = new Date(METRO_COST_UPDATED).toLocaleDateString("en-US", {
  month: "long",
  year: "numeric",
});

export async function generateMetadata({ params }: { params: Params }) {
  const { slug, city } = await params;
  const guide = getGuideBySlug(slug);
  const cityData = getCityBySlug(city);
  if (!guide || !cityData) return buildMetadata({ title: "Not found", noIndex: true });

  const model = buildLocalCostModel(guide, {
    name: cityData.name,
    label: `${cityData.name}, ${cityData.stateAbbr}`,
    stateName: cityData.stateName,
    tier: cityData.tier,
    notes: notesForTrade(cityData.notes, tradeForGuide(slug)),
    subdivision: "neighborhood",
    verifiedLocalPermits: Boolean(getLocalDetail(city)?.byGuide[slug]),
  });

  return buildMetadata({
    title: capitalize(
      `${guide.shortName} cost in ${cityData.name}, ${cityData.stateAbbr}`
    ),
    description: model.metaDescription,
    path: `/costs/${slug}/metro/${city}`,
    type: "article",
    publishedAt: METRO_COST_PUBLISHED,
    updatedAt: METRO_COST_UPDATED,
    authorName: kenHoven.name,
    section: "Metro Cost Guide",
    // Metro pages do not have their own image route. Reuse the related
    // national guide's existing image, rather than advertise a 404.
    image: `/costs/${slug}/opengraph-image`,
    noIndexFollow: !isCityGuideIndexable(city, slug),
  });
}

export default async function MetroCostPage({ params }: { params: Params }) {
  const { slug, city } = await params;
  const guide = getGuideBySlug(slug);
  const cityData = getCityBySlug(city);
  if (!guide || !cityData) notFound();

  const placeLabel = `${cityData.name}, ${cityData.stateAbbr}`;
  const model = buildLocalCostModel(guide, {
    name: cityData.name,
    label: placeLabel,
    stateName: cityData.stateName,
    tier: cityData.tier,
    notes: notesForTrade(cityData.notes, tradeForGuide(slug)),
    subdivision: "neighborhood",
  });

  const path = `/costs/${slug}/metro/${city}`;
  const pageTitle = capitalize(`${guide.shortName} cost in ${placeLabel}`);
  const nationalLabel = capitalize(`${guide.shortName} cost — national guide`);

  // Sibling metros in the same state, for cross-linking.
  const stateCitySiblings = CITIES.filter(
    (c) => c.stateAbbr === cityData.stateAbbr && c.slug !== cityData.slug
  ).slice(0, 4);

  // Links to the pages that carry verified local research (2026-11-19):
  //  - this city's own verified page, when the reader is on a sibling guide;
  //  - verified pages for the other cities in the state that the same-guide
  //    list above does not already reach.
  const cityVerifiedLink = getIndexedMetroLinkForCity(cityData.slug);
  const showCityVerifiedLink = cityVerifiedLink !== undefined && cityVerifiedLink.guideSlug !== slug;
  const sameGuideSiblingSlugs = new Set(stateCitySiblings.map((c) => c.slug));
  const stateVerifiedLinks = getIndexedMetroLinks().filter(
    (l) =>
      l.city.stateAbbr === cityData.stateAbbr &&
      l.city.slug !== cityData.slug &&
      !(l.guideSlug === slug && sameGuideSiblingSlugs.has(l.city.slug)),
  );

  // The statewide page only exists for the subset of states in the
  // state-cost data file. Only link to it when it actually resolves —
  // otherwise the cross-link 404s (e.g. Hawaii, Alaska, Idaho metros).
  const stateSlug = cityData.stateName.toLowerCase().replace(/\s+/g, "-");
  const statewidePageExists = getStateByslug(stateSlug) !== undefined;

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: "Repair Costs", href: "/costs" },
    { name: capitalize(guide.shortName), href: `/costs/${slug}` },
    { name: placeLabel, href: path },
  ];

  return (
    <>
      <Section padding="md" size="md">
        <Breadcrumb items={breadcrumbItems} />
      </Section>

      <Section padding="sm" size="md">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
          Metro cost guide
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl text-navy-900 leading-tight">
          {pageTitle}
        </h1>
        <p className="article-lede mt-5 text-lg text-ink-700 leading-relaxed max-w-3xl">
          {model.lede}
        </p>
        <p className="mt-5 text-sm text-ink-500 flex flex-wrap gap-x-4 gap-y-1">
          <span>
            By{" "}
            <Link href={kenHoven.url} className="no-underline hover:text-navy-900">
              {kenHoven.name}
            </Link>
          </span>
          <span>{`Updated ${REVIEWED_LABEL}`}</span>
          <span>{`Tier: ${model.tierLabel}`}</span>
        </p>

        <FairPriceChecker
          job={
            model.isServiceCall
              ? capitalize(`${guide.shortName} in ${placeLabel} (trip + first hour)`)
              : capitalize(`${guide.shortName} in ${placeLabel} (installed)`)
          }
          low={model.baseRange.low}
          fair={model.fair}
          high={model.baseRange.high}
          suspicious={model.suspicious}
          walkAway={model.walkAway}
          asOf={REVIEWED_LABEL}
          notes={
            model.isServiceCall
              ? `${cityData.name} pricing tier: ${model.tierLabel.toLowerCase()}. After the first hour, the hourly rate runs ${model.hourlyRangeText}.`
              : `${cityData.name} pricing tier: ${model.tierLabel.toLowerCase()}. Installed price, parts and labor. Work beyond a like-for-like swap is billed at about ${model.hourlyRangeText}/hour.`
          }
        />

        <QuoteRequestCTA
          job={`${guide.shortName} in ${placeLabel}`}
          placement="metro"
          className="mt-10 mb-0"
        />

        <h2 className="mt-12 font-serif text-2xl text-navy-900">
          {`What you're paying for in ${cityData.name}`}
        </h2>
        <div className="mt-3 space-y-4 text-ink-700 leading-relaxed">
          {model.isServiceCall ? (
            <>
              <p>
                <strong className="text-navy-900">Trip / dispatch fee.</strong>{" "}
                {`${model.baseRangeText} to send a licensed pro to your address. In ${cityData.name}, the first 30–60 minutes on site is normally included in that base.`}
              </p>
              <p>
                <strong className="text-navy-900">
                  Hourly rate after the first hour.
                </strong>{" "}
                {`${model.hourlyRangeText}/hour, applied to diagnostic time, install time, and anything beyond the trip-included window.`}
              </p>
            </>
          ) : (
            <>
              <p>
                <strong className="text-navy-900">One installed price.</strong>{" "}
                {`${model.baseRangeText} covers the unit, the labor and haul-away of the old one. A planned replacement does not normally carry a separate trip or dispatch fee — shops fold the visit into the job price, so a trip fee itemized on top of a flat replacement quote is worth questioning.`}
              </p>
              <p>
                <strong className="text-navy-900">
                  Extra labor, when it applies.
                </strong>{" "}
                {`About ${model.hourlyRangeText}/hour for anything past a like-for-like swap — a different size, a different type, a new location, or repairing what turns up behind the old unit.`}
              </p>
            </>
          )}
          <p>
            <strong className="text-navy-900">Parts and materials.</strong>{" "}
            Marked up 20–60% over retail at most shops. A $10 part can appear
            on your invoice at $12–$16.
          </p>
          {notesForTrade(cityData.notes, tradeForGuide(slug)) && (
            <p>
              <strong className="text-navy-900">
                {`${cityData.name}-specific factors.`}
              </strong>{" "}
              {notesForTrade(cityData.notes, tradeForGuide(slug))}
            </p>
          )}
        </div>

        {(() => {
          const lic = getStateLicensing(stateSlug);
          return lic ? (
            <LocalLicensing stateName={cityData.stateName} licensing={lic} trade={tradeForGuide(slug)} />
          ) : null;
        })()}

        {(() => {
          const detail = getLocalDetail(city);
          return detail ? (
            <LocalPermits
              placeName={cityData.name}
              detail={detail}
              guideSlug={slug}
              jobLabel={guide.shortName}
            />
          ) : null;
        })()}

        <h2 className="mt-12 font-serif text-2xl text-navy-900">
          {`Common ${cityData.name} job totals`}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-ink-300 text-left">
                <th className="py-2 pr-4 font-semibold text-navy-900">Job</th>
                {model.isServiceCall && (
                  <th className="py-2 pr-4 font-semibold text-navy-900">Time</th>
                )}
                <th className="py-2 font-semibold text-navy-900">Typical total</th>
              </tr>
            </thead>
            <tbody className="text-ink-700">
              {model.rows.map((row) => (
                <tr key={row.job} className="border-b border-ink-200">
                  <td className="py-2 pr-4">{row.job}</td>
                  {model.isServiceCall && (
                    <td className="py-2 pr-4">{row.time}</td>
                  )}
                  <td className="py-2">{row.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-ink-600 leading-relaxed">
          {model.tableNote}
        </p>

        <LocalPriceMethodology
          place={placeLabel}
          nationalBasis={guide.nationalBasis}
          nationalHref={`/costs/${slug}`}
          nationalLabel={nationalLabel}
          tierLabel={model.tierLabel}
          tierPct={model.tierPct}
          localRange={model.baseRangeText}
          localRangeMeaning={model.baseMeaning}
          reviewedOn={REVIEWED_LABEL}
          jobTotalFormula={
            model.isServiceCall
              ? { includedMinutes: DEFAULT_INCLUDED_MINUTES, hourlyRange: model.hourlyRangeText }
              : undefined
          }
        />

        <h2 className="mt-12 font-serif text-2xl text-navy-900">
          {`How to keep the cost down in ${cityData.name}`}
        </h2>
        <ul className="mt-3 list-disc pl-6 space-y-2 text-ink-700 leading-relaxed">
          {model.savingTips.map((tip) => (
            <li key={tip.title}>
              <strong>{tip.title}</strong> {tip.body}
            </li>
          ))}
        </ul>

        {model.diy && <DiyAlternative diy={model.diy} />}

        <ContractorRedFlagsBlock
          redFlags={[
            model.isServiceCall
              ? "Trip fee, diagnostic fee and first-hour labor all billed separately for one short visit."
              : "A trip or dispatch fee itemized on top of a flat-rate replacement quote.",
            "Materials marked up more than 3× retail (a $5 part billed at $25+).",
            "A quote that doesn't separate labor, parts, permit and disposal.",
            "Pressure to approve extra repairs on the same visit without a written estimate.",
            "Can't or won't give you a license (or local registration) number you can look up.",
          ]}
          whatToAskInstead={`Ask for an itemized written estimate before any work starts, and check the license number against whichever body licenses this trade in ${cityData.stateName} — a state board in most states, a city or county office in the rest.`}
          whenToWalkAway="The contractor won't put scope and price in writing, or can't give you a license number you can verify."
        />

        <div className="mt-12">
          <h2 className="font-serif text-2xl text-navy-900">FAQ</h2>
          <dl className="mt-4 divide-y divide-ink-200 border-y border-ink-200">
            {model.faqs.map((f) => (
              <div key={f.question} className="py-5">
                <dt className="font-medium text-navy-900">{f.question}</dt>
                <dd className="mt-2 text-ink-700 leading-relaxed">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>

        {stateCitySiblings.length > 0 && (
          <div className="mt-12">
            <h2 className="font-serif text-2xl text-navy-900">
              {`Other ${cityData.stateName} metros`}
            </h2>
            <ul className="mt-4 space-y-2 text-ink-700">
              {stateCitySiblings.map((sib) => (
                <li key={sib.slug}>
                  →{" "}
                  <Link
                    href={`/costs/${slug}/metro/${sib.slug}`}
                    className="no-underline text-navy-700 hover:text-navy-900"
                  >
                    {capitalize(
                      `${guide.shortName} cost in ${sib.name}, ${sib.stateAbbr}`
                    )}
                  </Link>
                </li>
              ))}
              {statewidePageExists && (
                <li>
                  →{" "}
                  <Link
                    href={`/costs/${slug}/${stateSlug}`}
                    className="no-underline text-navy-700 hover:text-navy-900"
                  >
                    {`Statewide ${guide.shortName} cost for ${cityData.stateName}`}
                  </Link>
                </li>
              )}
            </ul>
          </div>
        )}

        {stateVerifiedLinks.length > 0 && (
          <div className="mt-12">
            <h2 className="font-serif text-2xl text-navy-900">
              {`Verified local permit and code guides in ${cityData.stateName}`}
            </h2>
            <ul className="mt-4 space-y-2 text-ink-700">
              {stateVerifiedLinks.map((l) => (
                <li key={l.href}>
                  →{" "}
                  <Link href={l.href} className="no-underline text-navy-700 hover:text-navy-900">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-12">
          <h2 className="font-serif text-2xl text-navy-900">Related guides</h2>
          <ul className="mt-4 space-y-2 text-ink-700">
            {showCityVerifiedLink && cityVerifiedLink && (
              <li>
                →{" "}
                <Link
                  href={cityVerifiedLink.href}
                  className="no-underline text-navy-700 hover:text-navy-900"
                >
                  {`${cityVerifiedLink.label} — verified ${cityData.name} permit and code details`}
                </Link>
              </li>
            )}
            <li>
              →{" "}
              <Link
                href={`/costs/${slug}`}
                className="no-underline text-navy-700 hover:text-navy-900"
              >
                {nationalLabel}
              </Link>
            </li>
            <li>
              →{" "}
              <Link
                href="/contractor-red-flags"
                className="no-underline text-navy-700 hover:text-navy-900"
              >
                Contractor red flags
              </Link>
            </li>
            <li>
              →{" "}
              <Link
                href="/advice/signs-of-overpriced-quote"
                className="no-underline text-navy-700 hover:text-navy-900"
              >
                Signs of an overpriced quote
              </Link>
            </li>
            <li>
              →{" "}
              <Link
                href="/advice/three-contractor-quotes"
                className="no-underline text-navy-700 hover:text-navy-900"
              >
                Why three contractor quotes is the right number
              </Link>
            </li>
          </ul>
        </div>

        <p className="mt-10 text-xs text-ink-600 leading-relaxed">
          {`These ${placeLabel} ranges are modeled from national figures and a regional band, not collected from ${cityData.name} contractors. Real quotes vary by scope, access, demand and individual contractor. Use the range to spot outliers, not as a quote.`}
        </p>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          articleSchema({
            headline: pageTitle,
            description: model.metaDescription,
            url: path,
            datePublished: METRO_COST_PUBLISHED,
            dateModified: METRO_COST_UPDATED,
            authorUrl: kenHoven.url,
            authorName: kenHoven.name,
            articleSection: "Metro Cost Guide",
            image: `/costs/${slug}/opengraph-image`,
          }),
          faqSchema(model.faqs),
        ])}
      />
    </>
  );
}

/** Pre-build the full list of metro pages from the data file. */
export const dynamicParams = false;

// Metro-cost pages from this template:
// Pages = STATE_COST_GUIDES × CITIES indexable URLs total.
const _metroPageCount = CITIES.length * STATE_COST_GUIDES.length;
void _metroPageCount;
