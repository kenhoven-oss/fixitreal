import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildMetadata } from "@/lib/metadata";
import {
  jsonLdScript,
  articleSchema,
  faqSchema,
} from "@/lib/jsonld";
import { kenHoven } from "@/content/authors/ken-hoven";
import { RecommendedProductsSection } from "@/components/tools/RecommendedProductsSection";
import type { RecommendedProduct } from "@/components/tools/RecommendedProductCard";
import { BuyingGuideSections } from "@/components/tools/BuyingGuideSections";
import { itemListSchema } from "@/lib/jsonld";
import { AffiliateAnchor } from "@/components/ui/AffiliateAnchor";

/* --------------------------------------------------------------------------
   PRODUCTS
   ------------------------------------------------------------------------

   To add or edit a product:
     1. Open this file.
     2. Add an entry to the `products` array below, or edit an existing one.
     3. Paste your Amazon SiteStripe short link into the `affiliateUrl`
        field (example format: "https://amzn.to/4tlV9dU").
     4. Leave `affiliateUrl: ""` to publish the card without a buy button
        (useful while drafting).

   The affiliate disclosure shows automatically whenever at least one
   product has a non-empty `affiliateUrl`.
-------------------------------------------------------------------------- */

const products: RecommendedProduct[] = [
  {
    name: "25-ft manual hand auger",
    badge: "Best Overall",
    category: "Manual drain snake",
    bestFor: "Everyday sink and tub clogs within the first 15–20 feet of pipe.",
    whyItMadeTheList:
      "A 25-foot manual hand auger hits the sweet spot for homeowner use — long enough to reach most kitchen and bathroom clogs, short enough to control without a mess. A rotating drum keeps the cable tidy and lets you feed it slowly without kinking.",
    keyBuyingNotes:
      "Look for a steel cable in the 1/4-inch range, a drum with a secure lid, and a rubber hand grip. A thumb lock on the drum is worth the upgrade if you can find one.",
    avoidIf:
      "The clog is past 20 ft of pipe, or you're working a main sewer line.",
    typicalUse: "1–3 clogs per year for most homeowners.",
    skillLevel: "Beginner",
    riskLevel: "Low on PVC/ABS; moderate on old cast iron",
    verdict:
      "A versatile first cable tool for reachable fixture branch clogs.",
    affiliateUrl: "https://amzn.to/4tZgObP",
    buttonText: "Check price on Amazon",
  },
  {
    name: "Basic 15-ft zip-it style cable",
    badge: "Best Budget",
    category: "Hair/debris tool",
    bestFor: "Surface hair clogs in tubs, showers, and bathroom sinks.",
    whyItMadeTheList:
      "For a lot of bathroom clogs, the blockage is a wad of hair within six inches of the drain — not something a full auger can help with. A long plastic barbed strip pulls those out in seconds and costs very little.",
    keyBuyingNotes:
      "These are disposable by design. Buy a short multi-pack rather than one expensive unit; the tool takes the beating so your drain doesn't.",
    avoidIf:
      "The clog is deeper than ~6 inches in or in a kitchen sink with grease.",
    typicalUse:
      "Once or twice a year per bathroom drain that handles long hair.",
    skillLevel: "Beginner",
    riskLevel: "Low",
    verdict:
      "Cheap, disposable, and exactly right for hair clogs in tub drains.",
    affiliateUrl: "https://amzn.to/4cwgbzh",
    buttonText: "Check price on Amazon",
  },
  {
    name: "Flat-tape tub drain snake",
    badge: "Best for Tubs",
    category: "Tub-specific snake",
    bestFor: "Tub and shower clogs where a round cable gets stuck on the trap lever.",
    whyItMadeTheList:
      "Bathtub drains have an unusual geometry — a trip-waste lever and a low P-trap. A flat-tape snake threads past both more reliably than a round cable, and it takes up almost no space in a utility closet.",
    keyBuyingNotes:
      "Check the total length; 20 feet handles almost any tub clog. A plastic guide sleeve at the tip prevents finish scratches on the overflow plate.",
    avoidIf:
      "Your clog is in a kitchen sink — flat tape lacks the torque for grease.",
    typicalUse: "Used a handful of times per year on a stubborn tub.",
    skillLevel: "Beginner",
    riskLevel: "Low",
    verdict:
      "If a hand auger keeps catching at the trip lever, the flat tape fixes it.",
    affiliateUrl: "https://www.amazon.com/s?k=flat+tape+tub+drain+snake+20+ft&tag=fixitreal-20",
    buttonText: "Check price on Amazon",
  },
  {
    name: "Powered drum auger (homeowner grade)",
    badge: "Best for Tougher Clogs",
    category: "Powered snake",
    bestFor: "Recurring main-line or laundry-stack clogs a manual cable can't clear.",
    whyItMadeTheList:
      "Once a clog is more than 20 feet in or involves roots and grease, a manual cable stops making progress. A compact powered drum auger gives homeowners a middle option between renting a sewer machine and calling a plumber every time.",
    keyBuyingNotes:
      "Match cable length to the run you're trying to reach. Look for variable speed, a foot pedal if possible, and a properly sized cutter head for the line diameter. If the clog is in the main sewer line, call a pro instead — a wrong move can damage the line.",
    avoidIf:
      "You only clog a sink once a year — overkill, and the wrong cable can damage old pipes.",
    typicalUse: "Rural / older homes with recurring stack or laundry-line clogs.",
    skillLevel: "Intermediate (read the manual; mismatched cutter heads damage pipes)",
    riskLevel: "Moderate; high on degraded cast iron — call a plumber instead",
    verdict:
      "Right tool for recurring stack or branch clogs. Not the right tool for the main sewer.",
    affiliateUrl: "https://amzn.to/4sNWsBb",
    buttonText: "Check price on Amazon",
  },
];

/* --------------------------------------------------------------------------
   PAGE METADATA
-------------------------------------------------------------------------- */

const path = "/tools/best-drain-snakes-for-homeowners";
// NOTE: this page recommends drain snake *types*, not specific tested units —
// there are no hands-on measurements or original product-test photography. The title therefore must not claim "tested picks". Doing so
// contradicts the homepage promise (every buying guide carries an evidence
// disclosure label), is an FTC endorsement-guides exposure, and cannot compete in a SERP
// where Google's reviews system rewards demonstrable first-hand testing.
// If this guide is ever upgraded with real testing — named models, measured
// cable diameters, photos of each unit on a real clog — restore a testing
// claim then, and not before.
const pageTitle = "Best drain snakes 2026: the right type for each clog, ranked";
const pageDescription =
  "Which drain snake clears which clog — hand auger, zip-it strip, tub snake, or powered drum — what to check before buying, and when a clog is past DIY.";

// Single source of truth for this page's dates: OG metadata, the visible
// byline, and the Article JSON-LD all read from these two constants so they
// can never drift apart again.
const publishedAt = "2026-04-20";
const updatedAt = "2026-12-22";
const evidenceCheckedAt = "2026-12-03";
// Visible byline derives from the same constant as the metadata and JSON-LD.
const updatedLabel = new Date(updatedAt).toLocaleDateString("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
// The "if you only buy one" pick is the Best Overall card; it must carry a
// verified affiliate link or the quick-pick block is not rendered.
const quickPick = products[0];
const quickPickHref = quickPick.affiliateUrl?.trim() ?? "";

export const metadata = buildMetadata({
  title: pageTitle,
  description: pageDescription,
  path,
  type: "article",
  publishedAt,
  updatedAt,
  authorName: kenHoven.name,
  section: "Buying guide",
});

/* --------------------------------------------------------------------------
   FAQs
-------------------------------------------------------------------------- */

const faqs = [
  {
    question: "What are the different types of drain snakes?",
    answer:
      "For homeowners there are four: a hand-crank drum auger (¼-in cable, 15–25 ft) for sink, tub, and shower lines; a flat plastic zip-it strip for hair at the drain opening; a flat-tape tub snake that passes the overflow and drain crossbars; and a homeowner-grade powered drum auger that runs off a drill for longer runs. Toilet (closet) augers are a separate tool with a porcelain guard, and anything over ½-in cable or 50 ft is sewer-line equipment best left to a pro.",
  },
  {
    question: "Do drain snakes actually work?",
    answer:
      "Yes, when the clog is within the tool's reach and the tool matches the drain. A barbed hair strip pulls hair out of a shower or bathroom sink drain, and a hand auger can break up or retrieve buildup in a fixture branch line. A toilet needs a toilet (closet) auger, not a regular drain snake. A main-line backup, or a clog that keeps returning within weeks, is usually farther down the line and needs a plumber.",
  },
  {
    question: "What do professional plumbers use to unclog drains?",
    answer:
      "For main-line clogs, plumbers use motor-driven sectional snakes: heavy cable in sections, driven by a dedicated motor. For homeowners we recommend staying with fixture and branch lines and calling a plumber once the clog is in a shared stack or the main sewer.",
  },
  {
    question: "What is the best drain snake for a shower or bathroom sink?",
    answer:
      "Start with a hair strip, because shower and bathroom sink clogs are usually hair near the opening. For a bathroom sink, pull the pop-up stopper first. If the drain is still slow, use a 25-ft hand auger.",
  },
  {
    question: "What is the best drain snake for a kitchen sink?",
    answer:
      "A 25-ft hand-crank drum auger with a ¼-inch cable. Kitchen clogs are grease and food packed past the P-trap, usually 5–15 feet in, which is exactly the range a drum auger covers. Remove the P-trap first and feed the cable into the wall pipe rather than down through the basket strainer — you get a straight run and you can see what comes back. A hair strip is useless here and a powered auger is more than the job needs.",
  },
  {
    question: "Is a drain auger better than a drain snake?",
    answer:
      "They are two names for the same kind of tool: a flexible steel cable you feed into a drain to break up or pull back a clog. On this page a drum auger and a cable snake are the same thing. The choice that matters is the type, not the name: a hair strip for hair at the drain opening, a hand-crank drum auger for sink and tub lines, a toilet (closet) auger for a toilet, and a powered drum auger for longer runs.",
  },
  {
    question: "What is the best snake for a toilet?",
    answer:
      "A toilet auger, also called a closet auger: a 3- to 6-foot cable inside a rigid tube with a rubber or vinyl guard, built to reach through the bowl's trap without marking the porcelain. Try a flange plunger first. A regular drum auger is the wrong tool for a toilet because its bare cable scratches the bowl. If a toilet auger does not clear it, or more than one fixture is backing up, the clog is farther down the line and it is a plumber call.",
  },
  {
    question: "Can I snake my main sewer line myself?",
    answer:
      "We don't recommend it. Main-line clogs are usually roots, grease or scale 50–150 feet from the cleanout, which is work for the motor-driven sectional machines plumbers use. Renting one is possible, but it is awkward to run alone and a wrong cable pass can punch through a degraded joint. Several fixtures backing up at once, or sewage in a floor drain, are the signs to stop and call a plumber, who can also put a camera down the line.",
  },
  {
    question: "What works better than a drain snake?",
    answer:
      "It depends where the clog is. For a toilet, a flange plunger and then a toilet auger. For hair at a shower or bathroom sink opening, a $3–$6 barbed hair strip is the first tool to try. For a main-line backup, or a clog that returns within weeks, nothing a homeowner owns beats a plumber's sewer machine and camera. Chemical drain cleaners are not the better option; we don't recommend them for most homeowners.",
  },
  {
    question: "Do I need a powered snake, or is manual enough?",
    answer:
      "For most kitchen and bathroom clogs inside 20 feet of pipe, a manual hand auger is enough. A powered drum auger makes sense if you deal with recurring clogs farther down the line, such as a laundry stack or main-line grease buildup.",
  },
  {
    question: "Can a drain snake damage my pipes?",
    answer:
      "Used correctly, no. Problems come from forcing the cable when it stops, running a cutter head that's too large for the pipe, or using a powered snake on old, corroded cast-iron drains. If you hit hard resistance, stop and reassess instead of pushing.",
  },
  {
    question: "What about chemical drain cleaners?",
    answer:
      "We don't recommend them for most homeowners. They damage older pipes, create hazards if a pro later has to open the line, and often move the clog rather than clearing it. A snake and a plunger are safer tools.",
  },
  {
    question: "How far in can a homeowner safely snake?",
    answer:
      "Branch lines from a fixture to the nearest vent are fair game with a manual auger. Once you're past the P-trap and into a shared stack or the main sewer, call a plumber — a wrong cable pass can punch through a degraded joint.",
  },
  {
    question: "Is a drain snake worth owning if I only clog once a year?",
    answer:
      "Usually yes. A basic hand auger pays for itself the first time you avoid a service call. Store it in a bucket so the cable doesn't rust, and the tool lasts years.",
  },
];

/* --------------------------------------------------------------------------
   PAGE
-------------------------------------------------------------------------- */

const breadcrumbItems = [
  { name: "Home", href: "/" },
  { name: "Tools", href: "/tools" },
  { name: pageTitle, href: path },
];

export default function BestDrainSnakesGuide() {
  return (
    <>
      <Section padding="md" size="lg">
        <Breadcrumb items={breadcrumbItems} />
      </Section>

      <Section padding="sm" size="md">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
          Buying guide
        </p>
        <h1 className="mt-2 font-serif text-4xl md:text-5xl text-navy-900 leading-tight">
          {pageTitle}
        </h1>
        <p className="mt-4 text-sm text-ink-600 flex flex-wrap gap-x-4 gap-y-1">
          <span>
            By{" "}
            <Link href={kenHoven.url} className="no-underline hover:text-navy-900">
              {kenHoven.name}
            </Link>
          </span>
          <span>Updated {updatedLabel}</span>
          <span>8 min read</span>
        </p>

        {/* Auto-renders the Amazon Associates sentence when the page
            contains at least one affiliate link. Draft pages stay clean. */}

        <div className="mt-6 space-y-4 text-ink-800 leading-relaxed">
          <p>
            A drain snake is the cheapest way to clear a clog without calling
            a plumber — if you buy the right one. This guide keeps things
            homeowner-scaled: the options below handle the clogs you actually
            face (sink, tub, shower, laundry stack), not sewer-line work that
            belongs with a licensed pro.
          </p>
          <p>
            We&apos;re going to cover what matters before the product list:
            which type of snake fits which clog, what specs are worth paying
            for, and when a clog is past the point of DIY. Then the
            recommendations.
          </p>
        </div>

        {quickPickHref && (
        <aside
          aria-label="Quick pick"
          className="mt-6 rounded-lg border border-amber-200 border-l-4 border-l-amber-500 bg-amber-50/70 p-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-800">
            If you only buy one
          </p>
          <p className="mt-2 text-navy-900 leading-relaxed">
            A <strong>25-ft hand-crank drum auger</strong> is our general-purpose
            choice for a reachable sink, tub or shower clog beyond the stopper
            or trap. Start with a hair strip for hair near the drain opening.
            Skip the powered unit for an occasional clog; recurring backups
            or multiple affected fixtures need diagnosis, not a larger snake.
          </p>
          <p className="mt-3 text-sm">
            <AffiliateAnchor
              href={quickPickHref}
              productName={quickPick.name}
              placement="buying-guide-quick-pick"
              className="inline-flex items-center gap-1 font-semibold text-navy-700 no-underline border-b border-amber-500 pb-0.5 hover:text-navy-900"
            >
              See the 25-ft hand auger we recommend <span aria-hidden>↗</span>
            </AffiliateAnchor>
            <span className="text-ink-600">
              {" "}· or{" "}
              <a href="#our-picks" className="no-underline text-navy-700 hover:text-navy-900 border-b border-ink-300">
                compare all four types
              </a>
            </span>
          </p>
        </aside>
        )}

        <h2 id="short-answers" className="mt-10 font-serif text-2xl text-navy-900">
          Short answers: which drain snake, and does it work?
        </h2>
        <ul className="mt-3 list-disc pl-6 space-y-2 text-ink-700 leading-relaxed">
          <li>
            <strong className="text-navy-900">Best drain snake for most homes:</strong>{" "}
            a 25-ft hand-crank drum auger, plus a cheap hair strip if hair is
            the problem.
          </li>
          <li>
            <strong className="text-navy-900">Types of drain snake:</strong>{" "}
            hair strip (zip-it), drum auger (hand-crank or drill-powered), flat-tape tub snake, toilet (closet) auger, and the motor-driven sectional snake that plumbers use on main lines.{" "}
            <a href="#types-of-drain-snakes" className="no-underline text-navy-700 hover:text-navy-900 border-b border-ink-300">Details below</a>.
          </li>
          <li>
            <strong className="text-navy-900">Best snake for a shower or bathroom sink:</strong>{" "}
            a hair strip first, because hair near the drain opening is the
            usual cause. If the drain is still slow, step up to the 25-ft hand
            auger. <a href="#by-drain" className="no-underline text-navy-700 hover:text-navy-900 border-b border-ink-300">Drain-by-drain guide</a>.
          </li>
          <li>
            <strong className="text-navy-900">Do drain snakes actually work?</strong>{" "}
            Yes, on clogs the tool can reach, such as hair near the opening or
            buildup in a fixture branch line. A regular drain snake is the
            wrong tool for a toilet (use a toilet auger), for a main-line
            backup, and for a clog that returns within weeks. A plunger is the other first tool to try; see our{" "}
            <Link href="/tools/best-plungers-for-homeowners" className="no-underline text-navy-700 hover:text-navy-900 border-b border-ink-300">plunger guide</Link>.
          </li>
          <li>
            <strong className="text-navy-900">What do plumbers use?</strong>{" "}
            For main-line clogs, the motor-driven sectional snake described in
            the types section below. That is the equipment we tell homeowners
            to leave to a pro.
          </li>
        </ul>

        <h2 id="manufacturer-spec-examples" className="mt-10 font-serif text-2xl text-navy-900">
          Actual drain snake models: compare the cable before buying
        </h2>
        <p className="mt-3 text-ink-700 leading-relaxed">
          Buying by cable size and intended fixture is more useful than buying by
          length alone. These two examples show the difference between a manual
          drum auger and a cordless kit. Specifications were checked against
          manufacturer product pages on December 22, 2026; these are not
          hands-on test results or a ranking of individual models.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm text-left text-ink-700">
            <caption className="sr-only">Published specifications of two drain snake models</caption>
            <thead>
              <tr className="border-b border-ink-300 text-xs uppercase tracking-wide text-ink-600">
                <th scope="col" className="py-2 pr-4 font-semibold">Example model</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Included cable</th>
                <th scope="col" className="py-2 pr-4 font-semibold">When to consider it</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-200">
              <tr>
                <th scope="row" className="py-2 pr-4 font-medium">
                  <a href="https://drainbrain.com/products/canister-augers/" className="text-navy-700 underline underline-offset-2">General Pipe Cleaners Deluxe Spin-Thru 25SM (630030)</a>
                </th>
                <td className="py-2 pr-4">25 ft × 1/4 in.</td>
                <td className="py-2 pr-4">Manual drum auger; a starting point for reachable fixture-line clogs.</td>
              </tr>
              <tr>
                <th scope="row" className="py-2 pr-4 font-medium">
                  <a href="https://www.milwaukeetool.com/products/details/m12-drain-snake-kit/2571-21" className="text-navy-700 underline underline-offset-2">Milwaukee M12 Drain Snake Kit (2571-21)</a>
                </th>
                <td className="py-2 pr-4">25 ft × 5/16 in. bulb cable</td>
                <td className="py-2 pr-4">Cordless sink machine; a powered option for experienced users, not our default homeowner pick.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-ink-700 leading-relaxed">
          Neither is a dedicated toilet auger or a main-sewer machine. If you
          have a toilet clog, look for a closet auger with a bowl-protecting
          guard. Check the manufacturer&apos;s instructions for compatible
          pipe sizes, cable and safe operation before buying. The examples
          are separate from the affiliate links below.
        </p>

        <h2 id="types-of-drain-snakes" className="mt-10 font-serif text-2xl text-navy-900">
          Types of drain snakes (plumbing snakes) and which clog each one clears
        </h2>
        <div className="mt-3 space-y-4 text-ink-700 leading-relaxed">
          <p>
            <strong className="text-navy-900">Zip-it / hair snake (manual):</strong>{" "}
            A thin flexible plastic strip with barbs, designed for bathroom sink and tub drains clogged with hair. No rotation — just push in and pull out. Costs $3–$6.
          </p>
          <p>
            <strong className="text-navy-900">Drum auger (cable snake):</strong>{" "}
            A steel cable in a drum housing, hand-cranked or drill-powered. Reaches 15–50 feet into a drain to break up or retrieve blockages. The standard homeowner snake for sink and tub clogs past the trap. Costs $25–$80.
          </p>
          <p>
            <strong className="text-navy-900">Toilet auger (closet auger):</strong>{" "}
            A specialized snake with a protective sleeve designed to reach through the toilet trap without scratching the porcelain. Not interchangeable with a drain snake — the toilet-specific shape matters.
          </p>
          <p>
            <strong className="text-navy-900">Sectional / sewer snake (professional):</strong>{" "}
            Heavy-duty cable in sections, driven by a dedicated motor. For main-line clogs — roots, grease buildup, serious blockages 50–150 feet from the cleanout. This is a plumber tool; homeowner rental is possible but awkward to operate solo.
          </p>
        </div>

        <h2 id="by-drain" className="mt-10 font-serif text-2xl text-navy-900">
          Best drain snake by drain: kitchen sink, bathroom sink, shower, tub, toilet
        </h2>
        <div className="mt-3 space-y-4 text-ink-700 leading-relaxed">
          <p>
            The fixture tells you the tool. Each drain clogs in a predictable
            place and with a predictable material, so the right snake is
            usually obvious once you know where the blockage sits.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-sm text-left text-ink-700">
            <caption className="sr-only">Which drain snake to use for each household drain</caption>
            <thead>
              <tr className="border-b border-ink-300 text-xs uppercase tracking-wide text-ink-600">
                <th scope="col" className="py-2 pr-4 font-semibold">Drain</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Try first</th>
                <th scope="col" className="py-2 pr-4 font-semibold">If that fails</th>
                <th scope="col" className="py-2 pr-4 font-semibold">Clog usually sits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink-200">
              <tr>
                <th scope="row" className="py-2 pr-4 font-medium text-navy-900">Kitchen sink</th>
                <td className="py-2 pr-4">25-ft hand auger through the trap arm</td>
                <td className="py-2 pr-4">Plumber (grease farther down the branch)</td>
                <td className="py-2 pr-4">5–15 ft past the P-trap</td>
              </tr>
              <tr>
                <th scope="row" className="py-2 pr-4 font-medium text-navy-900">Bathroom sink</th>
                <td className="py-2 pr-4">Pull the pop-up stopper, then a hair strip</td>
                <td className="py-2 pr-4">25-ft hand auger</td>
                <td className="py-2 pr-4">At the stopper, or in the P-trap</td>
              </tr>
              <tr>
                <th scope="row" className="py-2 pr-4 font-medium text-navy-900">Shower</th>
                <td className="py-2 pr-4">Hair strip through the grate</td>
                <td className="py-2 pr-4">25-ft hand auger</td>
                <td className="py-2 pr-4">First 6 in, or 1–2 ft down at the trap</td>
              </tr>
              <tr>
                <th scope="row" className="py-2 pr-4 font-medium text-navy-900">Bathtub</th>
                <td className="py-2 pr-4">Hair strip, then flat-tape tub snake via the overflow</td>
                <td className="py-2 pr-4">Hand auger fed down the overflow</td>
                <td className="py-2 pr-4">Stopper linkage or the low P-trap</td>
              </tr>
              <tr>
                <th scope="row" className="py-2 pr-4 font-medium text-navy-900">Toilet</th>
                <td className="py-2 pr-4">Flange plunger, then a toilet (closet) auger</td>
                <td className="py-2 pr-4">Plumber — do not use a drum auger</td>
                <td className="py-2 pr-4">In the bowl&apos;s own trap, within 3–6 ft</td>
              </tr>
              <tr>
                <th scope="row" className="py-2 pr-4 font-medium text-navy-900">Laundry standpipe / floor drain</th>
                <td className="py-2 pr-4">Powered drum auger with the right cutter</td>
                <td className="py-2 pr-4">Plumber with a camera</td>
                <td className="py-2 pr-4">20 ft or more, often lint and scale</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-6 space-y-6 text-ink-700 leading-relaxed">
          <div>
            <h3 className="font-semibold text-navy-900">Best drain snake for a kitchen sink</h3>
            <p className="mt-2">
              The <strong className="text-navy-900">25-ft hand-crank drum auger</strong>.
              Kitchen clogs are grease and food that packed up past the
              P-trap, usually 5–15 feet into the branch line, and that is the
              range a ¼-inch cable in a drum is built for. Take the P-trap
              off and feed the cable straight into the wall pipe instead of
              down through the strainer — you get a straight shot, you keep the
              mess in a bucket, and you can see what comes back out. If the
              sink has a disposal, go in through the trap arm on the other
              bowl rather than through the disposal body. A hair strip does
              nothing against grease, and a powered auger is more torque than a
              1½-inch kitchen line wants.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-navy-900">Best drain snake for a bathroom sink</h3>
            <p className="mt-2">
              Start with the <strong className="text-navy-900">hair strip</strong>,
              but pull the pop-up stopper first. Loosen the nut on the pivot
              rod behind the tailpiece, lift the stopper out, and most of the
              time the clog — hair wrapped in soap scum — comes out with it.
              Run the barbed strip down the open drain to catch the rest. If
              the sink still drains slowly, the blockage is in or past the
              P-trap and you step up to the 25-ft hand auger, again fed from
              the wall side with the trap removed.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-navy-900">Best drain snake for a shower</h3>
            <p className="mt-2">
              A <strong className="text-navy-900">hair strip</strong> first,
              because shower clogs are almost always hair caught in the first
              six inches. Lift or unscrew the strainer grate and work the
              strip around the full circumference of the drain, not just
              straight down. If the strip comes up clean and the shower still
              pools, the clog is sitting at the trap one to two feet down, and
              a 25-ft hand auger goes in next. Showers have no overflow and no
              stopper linkage, so a round cable feeds straight in without
              catching — this is the easiest drain in the house to snake.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-navy-900">Best snake for a bathtub drain</h3>
            <p className="mt-2">
              This is where people get stuck, because a tub drain has a
              trip-lever or pop-up linkage sitting right where the cable wants
              to go. Try the hair strip through the drain opening first. If
              that doesn&apos;t clear it, use the{" "}
              <strong className="text-navy-900">flat-tape tub snake</strong>{" "}
              or a hand auger — but feed it down the <em>overflow</em>, not the
              drain. Remove the two screws on the overflow plate, pull the
              plate and the linkage out, and the cable drops straight into the
              trap. The flat tape is the better buy if your auger keeps
              catching at the crossbars; otherwise the 25-ft auger via the
              overflow works on nearly every tub.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-navy-900">Toilet: use a toilet auger, not a drain snake</h3>
            <p className="mt-2">
              None of the four picks on this page is the right tool for a
              toilet. A drum auger&apos;s bare cable scratches the porcelain
              and its ¼-inch wire can&apos;t push a solid obstruction through
              the trap. Start with a flange plunger (the kind with a fold-out
              lip). If that fails, a{" "}
              <strong className="text-navy-900">toilet auger</strong> — also
              called a closet auger — has a 3- to 6-foot cable inside a rigid
              tube with a rubber or vinyl guard, built to reach through the
              bowl&apos;s trap without marking it. If a toilet auger
              doesn&apos;t clear it, or more than one fixture is backing up,
              the problem is in the branch or main line and it&apos;s a
              plumber call.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-navy-900">Laundry standpipe, floor drain, or anything farther than 25 feet</h3>
            <p className="mt-2">
              Lint and scale build up well past the reach of a hand auger, so
              this is where the{" "}
              <strong className="text-navy-900">powered drum auger</strong>{" "}
              earns its place — with a cutter head sized to the pipe and the
              drill on low speed. The moment the clog turns out to be in the
              main sewer line (several fixtures backing up at once, sewage in
              a floor drain), stop; that line needs a camera and a sewer
              machine, and the{" "}
              <a href="#when-not-to-diy" className="no-underline text-navy-700 hover:text-navy-900 border-b border-ink-300">
                when-not-to-DIY section
              </a>{" "}
              below covers why.
            </p>
          </div>
        </div>

        <h2 className="mt-10 font-serif text-2xl text-navy-900">
          What matters most
        </h2>
        <div className="mt-3 space-y-4 text-ink-700 leading-relaxed">
          <p>
            <strong className="text-navy-900">Match the snake to the clog.</strong>{" "}
            Hair in a shower trap needs a disposable barbed strip, not a 25-ft
            auger. A kitchen-sink clog 8 feet in needs a hand auger, not a
            barbed strip. Buying one tool for every job wastes money and
            usually leaves you under-equipped for the job you actually have.
          </p>
          <p>
            <strong className="text-navy-900">Length and cable diameter matter more than brand.</strong>{" "}
            Homeowner clogs live in the first 15–25 feet of pipe. A 25-ft
            cable with a 1/4-inch diameter covers almost every sink and tub
            line. Longer cables in thinner diameters kink under torque;
            thicker cables don&apos;t bend into tight traps.
          </p>
          <p>
            <strong className="text-navy-900">A drum beats a loose coil.</strong>{" "}
            A drum keeps the cable contained, which keeps your bathroom floor
            clean and lets you feed the cable in controlled increments. Loose
            coils look cheaper but quickly get messy and unmanageable.
          </p>
          <p>
            <strong className="text-navy-900">Know when to stop.</strong>{" "}
            If a cable stops moving and you can&apos;t feel it turn into the
            clog, don&apos;t force it. Forcing a cable in old cast-iron or
            PVC can punch a hole in a degraded joint. If you&apos;ve tried
            twice and gotten nowhere, the clog is past where a homeowner
            snake is going to help.
          </p>
        </div>

        <RecommendedProductsSection
          id="our-picks"
          heading="Our picks"
          intro={
            <p>
              Four options that cover almost every homeowner drain job.
              Start at the top for general-purpose clogs; jump to the
              tub-specific or powered option if your situation matches.
              The comparison table below summarizes each in one line.
              Specs, current prices, and customer reviews change — verify
              before buying.
            </p>
          }
          products={products} evidence={{ basis: "editorial-research", lastChecked: evidenceCheckedAt, sources: ["Manufacturer specifications and instruction sheets", "Verified owner reports on retailer and manufacturer sites", "The author's own repair experience"] }}
        />

        <BuyingGuideSections
          whoShouldBuy={[
            "Homeowners who own a single-family home and have had at least one clog in the last two years.",
            "Renters in long-term leases with persistent slow drains the landlord won't address quickly.",
            "Anyone who has paid a plumber more than $200 for a clog clearance and doesn't want to do it twice.",
          ]}
          whoShouldSkip={[
            "Renters in short-term leases — the landlord owns the clog.",
            "Anyone with old cast-iron drains showing rust at joints. The wrong cable can punch through degraded pipe.",
            "Anyone facing a whole-house backup. That's a main-line clog and needs a licensed plumber with a sewer machine and a camera.",
          ]}
          commonMistakes={[
            "Buying a 50-ft cable when 25 ft is enough. Long thin cables kink under torque and tangle in the drum.",
            "Skipping the rubber grip and protective sleeve — they save your bathroom finishes from the cable.",
            "Using a powered snake on the main sewer line without a camera. You can punch holes in joints you can't see.",
            "Reaching for chemical drain cleaners first. They damage old pipes and make any later plumber visit hazardous.",
          ]}
          safety={
            <>
              A drain snake is fine for branch lines and fixture drains.
              For main-line backups, gas-line crossings, or any drain in a
              wall behind a finished surface, call a licensed plumber. Old
              cast-iron drains can fail when a cable forces past a
              degraded joint — that&apos;s an expensive repair pretending
              to be a cheap one.
            </>
          }
        />

        <h2 id="when-not-to-diy" className="mt-12 font-serif text-2xl text-navy-900">
          When not to DIY
        </h2>
        <div className="mt-3 space-y-4 text-ink-700 leading-relaxed">
          <p>
            A drain snake is homeowner-appropriate for branch lines —
            everything from a fixture to where it joins a vent or stack. Once
            the clog is past that point, you&apos;re working on shared
            infrastructure and the consequences of a mistake go up fast.
          </p>
          <p>
            Call a plumber if you see any of these:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Multiple fixtures backing up at the same time (a main-line clog,
              not a fixture clog).
            </li>
            <li>
              Sewage backing up in a floor drain or tub after a laundry run.
            </li>
            <li>
              A clog you can&apos;t reach from the nearest cleanout or
              fixture within 25 feet of cable.
            </li>
            <li>
              Old cast-iron drains where you can feel the cable catch at every
              joint — the pipe may be too degraded to snake safely.
            </li>
            <li>
              Anything that recurs within a few weeks of snaking. That&apos;s
              usually roots, belly, or scale, and it needs a camera and a
              real sewer machine.
            </li>
          </ul>
        </div>

        {/* FAQ */}
        <div className="mt-12">
          <h2 className="font-serif text-2xl text-navy-900">FAQ</h2>
          <dl className="mt-4 divide-y divide-ink-200 border-y border-ink-200">
            {faqs.map((f) => (
              <div key={f.question} className="py-5">
                <dt className="font-medium text-navy-900">{f.question}</dt>
                <dd className="mt-2 text-ink-700 leading-relaxed">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Related reading */}
        <div className="mt-12">
          <h2 className="font-serif text-2xl text-navy-900">Related reading</h2>
          <ul className="mt-4 space-y-2 text-ink-700">
            <li>
              →{" "}
              <Link href="/tools/best-plungers-for-homeowners" className="no-underline text-navy-700 hover:text-navy-900">
                Best plungers for homeowners
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/advice/sink-drain-leaking-under-kitchen-sink" className="no-underline text-navy-700 hover:text-navy-900">
                Sink drain leaking under the kitchen sink
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/advice/water-under-the-bathroom-sink" className="no-underline text-navy-700 hover:text-navy-900">
                Water under the bathroom sink — find the source
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/diy-or-hire/unclog-drain" className="no-underline text-navy-700 hover:text-navy-900">
                Should I unclog the drain myself or call a plumber?
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/advice/why-does-my-drain-smell" className="no-underline text-navy-700 hover:text-navy-900">
                Why does my drain smell? (and when a snake fixes it)
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/advice/roto-rooter-vs-local-plumber" className="no-underline text-navy-700 hover:text-navy-900">
                Roto-Rooter vs a local plumber — if the snake doesn&apos;t clear it
              </Link>
            </li>
            <li>
              →{" "}
              <Link href="/advice" className="no-underline text-navy-700 hover:text-navy-900">
                All consumer-first home-repair advice
              </Link>
            </li>
          </ul>
        </div>

        {/* Schema — Article + FAQPage + BreadcrumbList + ItemList. We
            deliberately do NOT emit Product schema because we don't
            publish verified prices, availability, or ratings; an ItemList
            of editorial picks is the truthful structured-data shape. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdScript([
            articleSchema({
              headline: pageTitle,
              description: pageDescription,
              url: path,
              datePublished: publishedAt,
              dateModified: updatedAt,
              authorUrl: kenHoven.url,
              authorName: kenHoven.name,
              articleSection: "Buying guide",
              image: "/opengraph-image",
            }),
            faqSchema(faqs),
            itemListSchema({
              name: pageTitle,
              description: pageDescription,
              url: path,
              items: products.map((p) => ({
                name: p.name,
                url: `${path}#${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
              })),
            }),
          ])}
        />
      </Section>
    </>
  );
}
