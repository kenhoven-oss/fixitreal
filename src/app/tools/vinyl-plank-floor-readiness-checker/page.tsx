import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { AffiliateAnchor } from "@/components/ui/AffiliateAnchor";
import { FloorReadinessChecker } from "@/components/tools/FloorReadinessChecker";
import { buildMetadata } from "@/lib/metadata";
import { amazonSearch } from "@/lib/amazon";
import { jsonLdScript, webApplicationSchema } from "@/lib/jsonld";
import { MANUAL_URL } from "@/lib/floor-readiness";

const path = "/tools/vinyl-plank-floor-readiness-checker";
const description = "Is your subfloor ready for luxury vinyl plank flooring? Check flatness, slope, moisture, substrate and transitions against your LVP installation manual.";
export const metadata = buildMetadata({
  title: "Vinyl Plank Flooring Subfloor Readiness Checker",
  description,
  path,
});

const manualProduct = "https://www.homedepot.com/p/323128823";
const asbestos = "https://www.epa.gov/asbestos/protect-your-family-exposures-asbestos";
const tools = [
  { name: "Long straightedge", search: "10 foot flooring straight edge", why: "Check the specified span for bumps, dips and rocking. Use the exact length required by the installation guide; borrow or rent one when practical." },
  { name: "Gap measuring gauge", search: "tapered gap gauge inch flooring", why: "Measure the largest actual gap underneath the straightedge. Choose a gauge with readable inch graduations for your tolerance." },
  { name: "Laser level", search: "self leveling line laser level tripod", why: "Compare elevation at different points when investigating slope or a room transition. It is not a substitute for the straightedge flatness check." },
  { name: "Wood moisture meter", search: "wood moisture meter hardwood plywood", why: "Check wood moisture when the flooring manual specifies this method. A wood meter is not a substitute for the required concrete moisture test." },
];

export default function FloorReadinessPage() {
  return (
    <>
      <Section padding="sm" size="lg" className="py-4! sm:py-6!">
        <Breadcrumb items={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }, { name: "Vinyl Plank Floor Readiness Checker", href: path }]} />
      </Section>
      <Section padding="sm" size="lg" className="pt-3! pb-4! sm:pt-5! sm:pb-6!">
        <div className="max-w-3xl">
          <h1 className="mt-0 font-serif text-4xl leading-tight text-navy-900 md:text-5xl">Is your floor ready for vinyl plank flooring?</h1>
          <p className="mt-5 text-lg leading-relaxed text-ink-700">
            Check subfloor flatness, slope, moisture and transitions against your click-lock luxury vinyl plank (LVP) flooring manual before laying the first plank.
          </p>
          <p className="mt-3 text-sm text-ink-600">By <Link href="/about" className="underline">Ken Hoven / FixItReal</Link> · Reviewed against manufacturer instructions December 22, 2026</p>
        </div>
      </Section>
      <Section padding="sm" size="lg" className="pt-3! sm:pt-4!">
        <FloorReadinessChecker />
        <noscript><p className="mt-3 text-ink-700">JavaScript is required for the interactive checklist. Read the manual and the preparation checklist below instead.</p></noscript>
      </Section>
      <Section padding="md" size="lg">
        <div className="max-w-4xl">
          <h2 className="font-serif text-2xl text-navy-900">A real floor transition from our renovation</h2>
          <div className="mt-5 grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <figure className="overflow-hidden rounded-xl border border-ink-200 bg-ink-50">
              <Image src="/images/lvp-floor-transition-real-project.jpg" alt="Spirit level placed across an exposed wood floor transition during subfloor preparation" width={850} height={1133} sizes="(min-width: 768px) 420px, 90vw" className="h-auto w-full" />
              <figcaption className="p-3 text-sm leading-relaxed text-ink-600">Original FixItReal project photograph, December 2026. A level spans the edge between existing wood flooring and an exposed wood surface. The photograph shows what was being checked, not a calibrated flatness reading or a completed repair.</figcaption>
            </figure>
            <div className="space-y-4 text-ink-700 leading-relaxed">
              <p>During an approximately 850-square-foot flooring renovation, Ken encountered varying elevations at the transition from the original house to an addition. The existing flooring and wood substrate did not form a simple uniform surface. The aim was to prepare the floor for new click-lock planks rather than assume the entire addition needed to be brought back to level.</p>
              <p>That distinction is the reason for this tool. A laser can identify elevation differences across rooms, while a straightedge can identify the local deviation that matters at a plank joint. Neither measurement alone tells you that the structure is sound. Suspected movement, settlement, moisture or soft areas must be evaluated before covering them.</p>
              <p>This is an in-progress project, not a claim that the pictured floor meets installation requirements. No measurement or repair result has been inferred from the photo.</p>
            </div>
          </div>
        </div>
      </Section>
      <Section padding="md" size="lg">
        <div className="max-w-3xl space-y-4 text-ink-700">
          <h2 className="font-serif text-2xl text-navy-900">Flat does not mean level</h2>
          <p>Flatness describes the deviation under a straight reference over a specified distance. Slope describes the elevation change over a horizontal run. A gently sloped surface can be flat, and a nearly level surface can still have a local hump. Some products limit both.</p>
          <div className="overflow-x-auto rounded-lg border border-ink-200">
            <table className="w-full text-left text-sm">
              <caption className="bg-ink-50 p-3 text-left font-semibold text-navy-900">Lifeproof rigid core example — May 2023 installation guide</caption>
              <thead className="border-b border-ink-200"><tr><th className="p-3" scope="col">Check</th><th className="p-3" scope="col">Requirement</th></tr></thead>
              <tbody className="divide-y divide-ink-200">
                <tr><th className="p-3 font-medium" scope="row">Flatness</th><td className="p-3">Maximum 1/4 in. deviation over 10 ft.</td></tr>
                <tr><th className="p-3 font-medium" scope="row">Slope</th><td className="p-3">Maximum 1 in. elevation change over 6 ft.</td></tr>
                <tr><th className="p-3 font-medium" scope="row">Transitions</th><td className="p-3">No abrupt height differences within the continuous surface.</td></tr>
                <tr><th className="p-3 font-medium" scope="row">Wood moisture</th><td className="p-3">Maximum 14% readings at multiple locations, using an appropriate meter for the listed wood substrates.</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm">These are from the <a href={MANUAL_URL} target="_blank" rel="noopener noreferrer" className="underline">installation guide</a> linked on the <a href={manualProduct} target="_blank" rel="noopener noreferrer" className="underline">Champagne Beach Wood 22-mil model page</a>, not universal LVP rules. Read the current instructions supplied with your exact product, especially if the model or wear-layer specification has changed.</p>
          <h3 id="high-and-low-areas" className="scroll-mt-24 font-serif text-xl text-navy-900">What to do with high and low areas</h3>
          <p>Record the location and deviation, including doorway edges. When the floor is sound and hazardous material has been ruled out, select a preparation method compatible with both the substrate and the flooring. A patch or leveling compound must be approved for the substrate, primer, intended thickness and feather-edge application where applicable; follow its data sheet. Do not use an extra foam pad to conceal unevenness.</p>
          <p>Do not sand, cut or scrape old resilient flooring or adhesive that may contain asbestos; the <a href={asbestos} target="_blank" rel="noopener noreferrer" className="underline">EPA recommends professional assessment before disturbing suspected material</a>. If the floor is soft, moving or showing settlement, stop and get appropriate professional advice before performing cosmetic preparation.</p>
          <p>For a soft area, start with our <Link href="/what-is-this/soft-spot-in-floor" className="underline decoration-amber-500">soft spot in the floor guide</Link>. If you are unsure which layer you are looking at, see <Link href="/glossary/subfloor-vs-flooring" className="underline decoration-amber-500">subfloor versus flooring</Link>.</p>
        </div>
      </Section>
      <Section padding="md" size="lg">
        <div className="max-w-3xl">
          <h2 id="measuring-tools" className="scroll-mt-24 font-serif text-2xl text-navy-900">Tools for measuring and planning the repair</h2>
          <p className="mt-3 text-ink-700">Only buy what your measurements and the floor system require. The following are tool categories, not tested product rankings. Verify the specifications, rental options and suitability before purchasing.</p>
          <p className="mt-2 text-sm text-ink-600">Affiliate disclosure: As an Amazon Associate, FixItReal earns from qualifying purchases. <Link href="/affiliate-disclosure" className="underline">How our affiliate links work.</Link></p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {tools.map((tool) => (
              <div key={tool.name} className="flex flex-col rounded-xl border border-ink-200 p-4">
                <h3 className="font-semibold text-navy-900">{tool.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700">{tool.why}</p>
                <AffiliateAnchor href={amazonSearch(tool.search)} productName={tool.name} placement="floor-readiness-tool" className="mt-4 inline-block self-start rounded-lg border border-amber-400 bg-amber-50 px-3 py-2 text-sm font-semibold text-navy-900 no-underline hover:bg-amber-100">Compare on Amazon ↗</AffiliateAnchor>
              </div>
            ))}
          </div>
          <p className="mt-5 text-ink-700">Choosing a meter? See the <Link href="/tools/best-moisture-meters-for-homeowners" className="underline decoration-amber-500">moisture meters we recommend for homeowners</Link>.</p>
        </div>
      </Section>
      <Section padding="md" size="lg">
        <div className="max-w-3xl space-y-4 text-ink-700">
          <h2 className="font-serif text-2xl text-navy-900">How the checker works</h2>
          <p>It compares one measured straightedge span with the exact entered tolerance and checks for separately reported safety and installation conditions. Missing or invalid measurements never pass. A gap that is already over the limit under a shorter straightedge counts as a failure, because the gap under a longer straightedge covering the same spot cannot be smaller; a gap within the limit under a shorter straightedge never counts as a pass. A known stop condition overrides a good flatness reading. It does not diagnose structural defects, verify testing methods, calculate compound quantities, or guarantee that the floor will meet a warranty.</p>
          <p>Answers remain in the browser session. If site analytics is enabled, a submitted check records only the overall result category and manual selection, not your measurements or address. Amazon links use the site’s existing affiliate click tracking.</p>
          <h3 className="font-serif text-xl text-navy-900">Sources</h3>
          <ul className="list-disc space-y-2 pl-5">
            <li><a className="underline" href={MANUAL_URL} target="_blank" rel="noopener noreferrer">Lifeproof rigid-core vinyl plank and tile installation instructions (May 1, 2023), pp. 1–3.</a></li>
            <li><a className="underline" href={manualProduct} target="_blank" rel="noopener noreferrer">Home Depot: Lifeproof Champagne Beach Wood 22 mil, I4445101LP, manufacturer document listing.</a></li>
            <li><a className="underline" href={asbestos} target="_blank" rel="noopener noreferrer">U.S. EPA: Protect Your Family from Exposures to Asbestos.</a></li>
          </ul>
          <p>See our <Link href="/about/methodology" className="underline">methodology</Link> and <Link href="/corrections" className="underline">corrections</Link> pages.</p>
        </div>
      </Section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(webApplicationSchema({ name: "FixItReal Vinyl Plank Floor Readiness Checker", description, url: path }))} />
    </>
  );
}
