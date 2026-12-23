import { getContentStats } from "@/lib/content-stats";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Card } from "@/components/ui/Card";
import { buildMetadata } from "@/lib/metadata";
import { jobs } from "@/content/jobs";
import {
  jsonLdScript,
  webApplicationSchema,
  collectionPageSchema,
} from "@/lib/jsonld";
import { QuoteRequestCTA } from "@/components/marketing/QuoteRequestCTA";

type BuyingGuide = { href: string; title: string; description: string };

const buyingGuides: BuyingGuide[] = [
  {
    href: "/tools/best-drain-snakes-for-homeowners",
    title: "Best drain snakes for homeowners",
    description:
      "Manual, hair-clog, tub-specific, and powered options — which to pick for which clog, and when the snake is past its limit.",
  },
  {
    href: "/tools/best-plungers-for-homeowners",
    title: "Best plungers for homeowners",
    description:
      "Why you need more than one, and how to match cup shape to the drain you're clearing.",
  },
  {
    href: "/tools/best-voltage-testers-for-homeowners",
    title: "Best voltage testers for homeowners",
    description:
      "What a tester can safely verify, what it can't, and the cheap set every homeowner with a fuse box should own.",
  },
  {
    href: "/tools/best-shop-vacs-for-water-cleanup",
    title: "Best shop vacs for water cleanup",
    description:
      "Sizing a wet/dry vac to the kind of leak you actually face — and the filter swap most homeowners forget.",
  },
  {
    href: "/tools/best-moisture-meters-for-homeowners",
    title: "Best moisture meters for homeowners",
    description:
      "Pin vs. pinless vs. dual-mode, and how to read a moisture reading without fooling yourself.",
  },
  {
    href: "/tools/best-caulk-and-caulk-guns-for-bath-and-kitchen",
    title: "Best caulk and caulk guns for bath and kitchen",
    description:
      "Silicone vs. siliconized-acrylic, plus the prep tools that separate a clean bead from a lumpy mess.",
  },
  {
    href: "/tools/best-carbon-monoxide-detectors",
    title: "Best carbon monoxide detectors",
    description:
      "Plug-in with digital readout, sealed 10-year combos, and why standard alarms miss chronic low-level exposure.",
  },
  {
    href: "/tools/best-smoke-detectors-for-homeowners",
    title: "Best smoke detectors for homeowners",
    description:
      "Photoelectric vs. ionization, sealed 10-year units, and matching hardwired replacements to your existing harness.",
  },
  {
    href: "/tools/best-fire-extinguishers-for-home",
    title: "Best fire extinguishers for home",
    description:
      "Kitchen class-K, garage ABC, and where each one actually belongs — most homes have the wrong extinguisher in the wrong room.",
  },
  {
    href: "/tools/best-water-leak-detectors",
    title: "Best water leak detectors",
    description:
      "Wi-Fi sensors, cable perimeter alarms, and automatic shutoffs — which one prevents the $10,000 claim.",
  },
  {
    href: "/tools/best-toilet-flappers-and-fill-valves",
    title: "Best toilet flappers and fill valves",
    description:
      "A running toilet wastes 200 gallons a day. Which $5–$12 part you need, and the 2-minute food-coloring test that tells you.",
  },
  {
    href: "/tools/best-stud-finders-for-homeowners",
    title: "Best stud finders for homeowners",
    description:
      "Why a $12 magnetic finder beats most electronic ones on standard drywall — and when you actually need the electronic kind.",
  },
  {
    href: "/tools/best-drywall-repair-kits",
    title: "Best drywall repair kits",
    description:
      "Spackling for nail holes, mesh patches for doorknob holes, clip backers for the big ones — matched to hole size.",
  },
  {
    href: "/tools/best-pipe-repair-clamps",
    title: "Best pipe repair clamps for emergency leaks",
    description:
      "Stainless clamps for pinholes, Fernco couplings for drain lines, silicone tape for the first 20 minutes.",
  },
  {
    href: "/tools/best-home-water-pressure-gauges",
    title: "Best home water pressure gauges",
    description:
      "A $12 gauge tells you if pressure over 80 PSI is quietly destroying your fixtures — and the PRV that fixes it.",
  },
  {
    href: "/tools/best-circuit-breaker-finders",
    title: "Best circuit breaker finders",
    description:
      "Label an unlabeled panel in an afternoon instead of flipping every breaker in the house.",
  },
  {
    href: "/tools/best-pipe-insulation-and-heat-cable",
    title: "Best pipe insulation and heat cable for winter",
    description: "Foam sleeves slow heat loss, heat cable adds it — which pipe needs which, and the fire-safety rule for old heat tape.",
  },
  {
    href: "/tools/best-furnace-filters",
    title: "Best furnace filters: which MERV rating you need",
    description: "MERV 8 for most homes, 11 for allergies and pets, 13 only if the furnace can handle it. Sizes, schedules, and the backwards-arrow mistake.",
  },
  {
    href: "/tools/best-gfci-outlets-for-homeowners",
    title: "Best GFCI outlets for kitchens, bathrooms, and garages",
    description: "Self-testing 20A as the default, weather-resistant with an in-use cover outdoors, and the LINE/LOAD wiring mistake that silently disables protection.",
  },
  {
    href: "/tools/best-automatic-water-shutoff-valves",
    title: "Best automatic water shutoff valves",
    description: "Smart valves that close the main when a pipe bursts while you're away — and the insurance discount that often pays for them.",
  },
];

export const metadata = buildMetadata({
  title: "Home repair tools & buying guides",
  description:
    "Interactive tools for home-repair decisions plus homeowner-focused buying guides for the parts and tools you actually need.",
  path: "/tools",
});

export default async function ToolsHub() {
  // Derived from the content collections at build time — see content-stats.ts.
  const stats = await getContentStats();
  const verdictCount = stats.diyVerdicts;
  const buyingGuideCount = stats.buyingGuides;

  return (
    <>
      <Section padding="md" size="lg">
        <Breadcrumb items={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }]} />
      </Section>

      <Section padding="sm" size="lg">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Tools
          </p>
          <h1 className="mt-2 font-serif text-4xl md:text-5xl text-navy-900 leading-tight">
            Tools and buying guides for real homeowners
          </h1>
          <p className="mt-6 text-lg text-ink-700 leading-relaxed">
            <strong className="text-navy-900">{verdictCount} DIY-or-hire verdicts</strong>,{" "}
            <strong className="text-navy-900">{buyingGuideCount} homeowner-focused buying guides</strong>,
            and a dated 2026 cost calendar — all kept current. No bloat, no
            affiliate hype, no &quot;top 10&quot; lists padded with junk. Honest
            picks you&apos;d pass along to a neighbor.
          </p>
        </div>
      </Section>

      <Section padding="sm" size="lg">
        <QuoteRequestCTA placement="hub-tools" className="my-0" />
      </Section>

      {/* Decision & vetting tools */}
      <Section padding="md" size="lg">
        <h2 className="font-serif text-2xl text-navy-900">Decision &amp; vetting tools</h2>
        <p className="mt-2 text-ink-700 max-w-3xl">
          Interactive tools for the two questions a homeowner asks most:{" "}
          <em>should I do this myself?</em> and <em>is this quote fair?</em>
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card
            href="/tools/diy-or-hire"
            eyebrow={`Decision database · ${jobs.length} jobs`}
            title="DIY or Hire"
            description="Pick a job. Get a verdict, a cost comparison, permit rules, and our reasoning. No quiz — just the answer."
          />
          <Card
            href="/tools/contractor-quote-checker"
            eyebrow="11 red flags"
            title="Contractor Quote Checker"
            description="Run a contractor quote through the 11-question checklist. Outputs risk level + clarifying questions to bring back before signing."
          />
          <Card
            href="/tools/vinyl-plank-floor-readiness-checker"
            eyebrow="Floor preparation · Readiness check"
            title="Vinyl Plank Floor Readiness Checker"
            description="Check subfloor flatness, slope, moisture and transitions against your flooring manual before laying click-lock planks."
          />
        </div>
      </Section>

      {/* Troubleshooters */}
      <Section padding="md" size="lg">
        <h2 className="font-serif text-2xl text-navy-900">Troubleshooters</h2>
        <p className="mt-2 text-ink-700 max-w-3xl">
          Tell us what it is doing and get the checks to try, in order, with the safety steps and sources for each.
        </p>
        <p className="mt-2 text-sm text-ink-600 max-w-3xl">
          More equipment guides are in the{" "}
          <Link href="/outdoor-power" className="text-navy-700 underline">
            outdoor power equipment hub
          </Link>
          .
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card
            href="/tools/snow-blower-troubleshooter"
            eyebrow="Winter · Gas, battery and corded"
            title="Snow Blower Troubleshooter"
            description="Won't start, won't throw, auger not turning, battery cutting out. Ordered checks for your machine type, drawn from manufacturer manuals and CPSC guidance."
          />
        </div>
      </Section>

      {/* Cost tools */}
      <Section padding="md" size="lg">
        <h2 className="font-serif text-2xl text-navy-900">Cost tools</h2>
        <p className="mt-2 text-ink-700 max-w-3xl">
          Real 2026 cost ranges for the projects homeowners actually price out.
          Use these before you call a contractor — and to sanity-check a bid
          when you get one.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <Card
            href="/tools/repair-cost-estimator"
            eyebrow="Repair lookup"
            title="Repair Cost Estimator"
            description="Pick a common home repair. Get the 2026 DIY and hired cost range, a verdict, and what drives the price."
          />
          <Card
            href="/tools/home-renovation-cost-estimator"
            eyebrow="Project planning"
            title="Home Renovation Cost Estimator"
            description="Kitchen, bath, addition, deck. Project type + finish level + sq ft + region returns a planning cost range."
          />
          <Card
            href="/tools/diy-project-cost-tracker"
            eyebrow="DIY tracker"
            title="DIY Project Cost Tracker"
            description="Log materials, tools, permits, and your time on a DIY project. Optional contractor quote for savings comparison."
          />
          <Card
            href="/tools/home-cleaning-cost-calculator"
            eyebrow="Service quote"
            title="Home Cleaning Cost Calculator"
            description="What a one-time deep clean or recurring service should cost for your home size and add-ons."
          />
          <Card
            href="/home-repair-cost-calendar"
            eyebrow="Free PDF · Seasonal"
            title="Home Repair Cost Calendar"
            description="Every month with 2026 cost ranges for the maintenance tasks that come due. Prevents expensive surprises."
          />
        </div>
      </Section>

      {/* Buying guides */}
      <Section padding="md" size="lg" className="bg-ink-50">
        <h2 className="font-serif text-2xl text-navy-900">
          Buying guides · {buyingGuideCount} categories
        </h2>
        <p className="mt-2 text-ink-700 max-w-3xl">
          Category-level picks for the tools and parts a homeowner actually
          needs. Category descriptions are honest, not hype — we say when a
          category isn&apos;t worth owning, too.
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {buyingGuides.map((g) => (
            <Card
              key={g.href}
              href={g.href}
              eyebrow="Buying guide"
              title={g.title}
              description={g.description}
            />
          ))}
        </div>

        <p className="mt-10 text-sm">
          <Link href="/about/methodology" className="no-underline text-navy-700 hover:text-navy-900">
            How we pick what we recommend →
          </Link>
        </p>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          collectionPageSchema({
            name: "FixItReal tools",
            description:
              "Interactive decision tools and homeowner-focused buying guides for home-repair parts and gear.",
            url: "/tools",
            hasPart: [
              { name: "DIY or Hire", url: "/tools/diy-or-hire" },
              { name: "Contractor Quote Checker", url: "/tools/contractor-quote-checker" },
              { name: "Repair Cost Estimator", url: "/tools/repair-cost-estimator" },
              { name: "Home Renovation Cost Estimator", url: "/tools/home-renovation-cost-estimator" },
              { name: "DIY Project Cost Tracker", url: "/tools/diy-project-cost-tracker" },
              { name: "Home Cleaning Cost Calculator", url: "/tools/home-cleaning-cost-calculator" },
              { name: "Home Repair Cost Calendar", url: "/home-repair-cost-calendar" },
              ...buyingGuides.map((g) => ({ name: g.title, url: g.href })),
            ],
          }),
          webApplicationSchema({
            name: "DIY or Hire",
            description:
              "Pick a home repair job and get a verdict — DIY or hire a pro — with cost comparison, permit rules, and our reasoning.",
            url: "/tools/diy-or-hire",
            applicationCategory: "UtilityApplication",
          }),
          webApplicationSchema({
            name: "Contractor Quote Checker",
            description:
              "Interactive 11-question checklist for residential contractor quotes. Outputs risk level + clarifying questions.",
            url: "/tools/contractor-quote-checker",
            applicationCategory: "UtilityApplication",
          }),
          webApplicationSchema({
            name: "Repair Cost Estimator",
            description:
              "2026 cost ranges for common home repairs with DIY-or-hire verdict and what drives the price.",
            url: "/tools/repair-cost-estimator",
            applicationCategory: "UtilityApplication",
          }),
        ])}
      />
    </>
  );
}
