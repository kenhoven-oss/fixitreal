import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { TrustBar } from "@/components/marketing/TrustBar";
import { NewsletterBlock } from "@/components/marketing/NewsletterBlock";
import { WhatWeDontDo } from "@/components/marketing/WhatWeDontDo";
import { SeasonalChecklist } from "@/components/marketing/SeasonalChecklist";
import { CategoryGrid } from "@/components/marketing/CategoryGrid";
import { buildMetadata } from "@/lib/metadata";
import { jsonLdScript, itemListSchema } from "@/lib/jsonld";
import { quotePageVisible } from "@/lib/networx";
import { loadArticlesByPillar } from "@/lib/articles-loader";
import { kenHoven } from "@/content/authors/ken-hoven";
import { FreeFormCTA } from "@/components/marketing/FreeFormCTA";
import { HomeQuoteBox } from "@/components/leadgen/HomeQuoteBox";
import { heroProjects } from "@/content/hero-projects";

export const metadata = buildMetadata({
  title: "Honest home repair advice and 2026 cost guides",
  description:
    "A consumer-advocate home repair site. Honest answers on what to fix yourself, what repairs should cost in 2026, and when to call a pro.",
  path: "/",
});

/**
 * Manually curated order for the homepage "Featured decisions" grid.
 *
 * Ordered by homeowner-intent strength — the jobs readers arrive on the site
 * most often trying to decide on — not by publication date. Each slug must
 * correspond to an MDX article in src/content/articles/diy-or-hire/.
 * Missing articles are dropped silently so the section stays resilient as
 * content moves.
 */
const featuredDecisionSlugs = [
  "toilet",              // top plumbing search volume, concrete DIY savings
  "water-heater",        // very high-intent YMYL — big savings decision
  "garbage-disposal",    // high volume, clear DIY-recommended verdict
  "unclog-drain",        // extremely high search volume, clear DIY answer
  "ceiling-fan",         // seasonal spike + borderline YMYL electrical
  "garage-door-opener",  // YMYL safety guidance (torsion springs)
] as const;

/**
 * Cost guides and advice articles featured on the homepage. Chosen by what
 * earns search traffic (Dec 2026 Search Console review), not by publish
 * date, so the homepage passes internal-link weight to the pages that rank.
 * Missing slugs are dropped; if fewer than three resolve, the newest
 * articles fill the gap.
 */
const featuredCostSlugs = [
  "water-heater-replacement",
  "garbage-disposal-replacement",
  "smoke-detector-replacement",
  "drywall-patch-cost",
] as const;
const featuredAdviceSlugs = [
  "garbage-disposal-leaking",
  "how-often-to-replace-smoke-detectors",
  "tankless-vs-tank-water-heater",
  "water-leak-detection",
] as const;

// Curated set of buying guides shown on the homepage.
const featuredGuides = [
  {
    href: "/tools/best-drain-snakes-for-homeowners",
    title: "Drain snakes",
    blurb: "Match the tool to the clog — manual, hair-clog, tub, powered.",
  },
  {
    href: "/tools/best-voltage-testers-for-homeowners",
    title: "Voltage testers",
    blurb: "What a tester can safely verify, and what still needs an electrician.",
  },
  {
    href: "/tools/best-moisture-meters-for-homeowners",
    title: "Moisture meters",
    blurb: "Find the source of a leak without guessing — pin vs. pinless.",
  },
  {
    href: "/tools/best-shop-vacs-for-water-cleanup",
    title: "Shop vacs for water",
    blurb: "Size a wet/dry vac to the kind of leak you actually face.",
  },
];

// Desktop collage positions (lg+). Below lg the first two cards sit in a
// simple two-column grid and the third is hidden.
const heroCardLayout = [
  "-rotate-1 lg:absolute lg:left-0 lg:top-0 lg:w-[240px] lg:-rotate-[1.5deg] xl:w-[290px]",
  "rotate-1 lg:absolute lg:left-[100px] lg:top-[310px] lg:w-[250px] lg:rotate-[1.5deg] xl:left-[130px] xl:top-[350px] xl:w-[280px]",
  "hidden lg:block lg:absolute lg:left-[228px] lg:top-5 lg:w-[145px] lg:rotate-2 xl:left-[270px] xl:w-[165px]",
] as const;
const heroCardAspect = [
  "aspect-square",
  "aspect-square lg:aspect-[5/4]",
  "aspect-[4/3]",
] as const;

export default async function Home() {
  const [costs, advice, decisions] = await Promise.all([
    loadArticlesByPillar("costs"),
    loadArticlesByPillar("advice"),
    loadArticlesByPillar("diy-or-hire"),
  ]);

  const pickFeatured = <T extends { frontmatter: { slug: string } }>(
    pool: T[],
    slugs: readonly string[]
  ): T[] => {
    const bySlug = new Map(pool.map((a) => [a.frontmatter.slug, a]));
    const picked = slugs
      .map((slug) => bySlug.get(slug))
      .filter((a): a is T => a !== undefined);
    return picked.length >= 3 ? picked : pool.slice(0, 3);
  };
  const featuredCosts = pickFeatured(costs, featuredCostSlugs);
  const featuredAdvice = pickFeatured(advice, featuredAdviceSlugs);

  // Resolve curated slugs to loaded articles, preserving our manual order and
  // dropping any slug that no longer has a matching MDX file.
  const decisionsBySlug = new Map(
    decisions.map((a) => [a.frontmatter.slug, a])
  );
  const featuredDecisions = featuredDecisionSlugs
    .map((slug) => decisionsBySlug.get(slug))
    .filter((a): a is NonNullable<typeof a> => a !== undefined);

  // "Reviewed" stamp reflects the most recent content update across all
  // published articles — an honest, auto-maintained trust signal.
  const allArticleDates = [...costs, ...advice, ...decisions].map(
    (a) => a.frontmatter.updatedAt ?? a.frontmatter.publishedAt
  );
  const latestReviewIso = allArticleDates.sort().reverse()[0];
  const latestReview = latestReviewIso
    ? new Date(latestReviewIso).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : null;

  return (
    <>
      {/* ==============================================================
           HERO — light Stitch-style treatment. Off-white surface with
           the interior photo at reduced opacity; editorial dark-navy
           headline; soft gradient fades the image to the left so the
           type always has a clean surface to sit on.
           ============================================================== */}
      <section className="relative overflow-hidden bg-ink-50">
        <div className="relative z-10 mx-auto max-w-6xl px-6 py-10 md:py-12 lg:py-14 grid gap-10 lg:gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-700">
              The homeowner decision engine
            </p>
            <h1 className="mt-5 font-serif text-5xl md:text-7xl leading-[1.04] tracking-tight text-navy-900">
              Decide what to fix,{" "}
              <span className="text-amber-700">what it should cost,</span> and
              what actually matters.
            </h1>
            <p className="mt-6 text-lg md:text-xl text-ink-700 max-w-2xl leading-relaxed">
              FixItReal helps homeowners decide what to repair, what to hire
              out, what inspection items matter, what contractor red flags to
              watch for, and which home repair products are worth buying — from
              an independent editor with no warranty advertisers.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/tools/diy-or-hire"
                data-track="homepage_cta_click"
                data-track-label="hero-diy-or-hire-verdict"
                className="inline-flex items-center rounded-md bg-navy-900 px-6 py-3 text-sm font-semibold text-white visited:text-white no-underline hover:bg-navy-800 transition-colors"
              >
                DIY or hire? Get the verdict
              </Link>
              <Link
                href="/advice"
                data-track="homepage_cta_click"
                data-track-label="hero-browse-repair-guides"
                className="inline-flex items-center rounded-md border border-ink-300 bg-white px-6 py-3 text-sm font-semibold text-navy-900 visited:text-navy-900 no-underline hover:border-navy-700 transition-colors"
              >
                Browse repair guides
              </Link>
            </div>
            {/* Popular article shortcuts — give a visitor with a specific
                repair in mind a direct path to the exact article without
                scrolling past the hero. Kept subtle so the hero stays clean. */}
            <p className="mt-7 text-sm text-ink-700 max-w-2xl leading-relaxed">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-600 mr-2">
                Popular:
              </span>
              <Link
                href="/diy-or-hire/toilet"
                className="text-navy-700 underline decoration-amber-500 decoration-[1.5px] underline-offset-[3px] hover:text-navy-900"
              >
                Toilet replacement
              </Link>
              {" · "}
              <Link
                href="/diy-or-hire/water-heater"
                className="text-navy-700 underline decoration-amber-500 decoration-[1.5px] underline-offset-[3px] hover:text-navy-900"
              >
                Water heater
              </Link>
              {" · "}
              <Link
                href="/diy-or-hire/garbage-disposal"
                className="text-navy-700 underline decoration-amber-500 decoration-[1.5px] underline-offset-[3px] hover:text-navy-900"
              >
                Garbage disposal
              </Link>
              {" · "}
              <Link
                href="/diy-or-hire/unclog-drain"
                className="text-navy-700 underline decoration-amber-500 decoration-[1.5px] underline-offset-[3px] hover:text-navy-900"
              >
                Unclog a drain
              </Link>
              {" · "}
              <Link
                href="/diy-or-hire/ceiling-fan"
                className="text-navy-700 underline decoration-amber-500 decoration-[1.5px] underline-offset-[3px] hover:text-navy-900"
              >
                Ceiling fan
              </Link>
            </p>
            {/* Credibility meta: author + last-reviewed date + standards link.
                Small type, kept compact so it reinforces E-E-A-T without
                competing with the hero CTAs visually. */}
            <div className="mt-7 flex items-center gap-3">
              <Image
                src={kenHoven.photo}
                alt={`${kenHoven.name}, ${kenHoven.role} of FixItReal`}
                width={44}
                height={44}
                sizes="44px"
                className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-ink-200"
              />
            <p className="text-sm text-ink-700 flex flex-wrap items-center gap-x-3 gap-y-1">
              <span>
                Written and edited by{" "}
                <Link
                  href={kenHoven.url}
                  className="font-semibold text-navy-700 hover:text-navy-900 no-underline"
                >
                  {kenHoven.name}
                </Link>
                , {kenHoven.role}
              </span>
              {latestReview && (
                <>
                  <span aria-hidden className="text-ink-400">
                    ·
                  </span>
                  <span>Content reviewed {latestReview}</span>
                </>
              )}
              <span aria-hidden className="text-ink-400">
                ·
              </span>
              <Link
                href="/about/editorial-standards"
                className="text-navy-700 hover:text-navy-900 no-underline border-b border-amber-500 pb-0.5"
              >
                Editorial standards
              </Link>
            </p>
            </div>
          </div>

          {/* Real project photos from Ken's own kitchen — replaces the old
              stock interior background. Framed cards with captions, each
              linking to its first-person write-up. Two cards side by side
              below lg; a three-card collage on desktop. */}
          <div className="lg:col-span-5">
            <h2 className="mb-5 text-sm font-semibold tracking-wide text-ink-600">
              Real projects. Real costs. Firsthand experience.
            </h2>
            <div className="grid grid-cols-2 gap-4 lg:relative lg:block lg:h-[580px] xl:h-[640px]">
              {heroProjects.map((p, i) => (
                <Link
                  key={p.src}
                  href={p.href}
                  data-track="homepage_project_card_click"
                  data-track-label={p.caption}
                  className={`group block rounded-xl border border-ink-200 bg-white p-2 pb-0 no-underline shadow-lg shadow-navy-900/10 transition-transform hover:z-10 hover:-translate-y-1 focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-700 ${heroCardLayout[i]}`}
                >
                  <div className={`relative overflow-hidden rounded-md ${heroCardAspect[i]}`}>
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(min-width: 1024px) 290px, 45vw"
                      priority={i === 0}
                      className="object-cover"
                    />
                  </div>
                  <p className="px-1 py-2.5 text-xs font-semibold leading-snug text-navy-900">
                    {p.caption}
                    {p.detail && (
                      <span className="mt-0.5 block font-normal text-ink-600">
                        {p.detail}
                      </span>
                    )}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* QUOTE BOX — job picker; the Networx form opens in place on request. */}
      {quotePageVisible() && (
        <Section padding="sm" size="lg" className="bg-ink-50">
          <HomeQuoteBox />
        </Section>
      )}

      {/* ==============================================================
           DECISION PATHS — "What repair are you dealing with?"
           Routes visitors into the right hub based on intent within
           seconds of landing. Each card matches a specific homeowner
           job-to-be-done, not a content category.
           ============================================================== */}
      <Section padding="xl" className="bg-ink-50">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Start here
          </p>
          <h2 className="mt-2 font-serif text-3xl md:text-4xl text-navy-900 leading-tight">
            What repair are you dealing with?
          </h2>
          <p className="mt-3 text-ink-700 leading-relaxed">
            Pick the situation that matches yours. We&apos;ll route you to the
            decision tool, cost guide, or contractor-quote check that actually
            fits.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              href: "/contractor-red-flags",
              eyebrow: "Got a contractor quote",
              title: "Is this price fair?",
              blurb:
                "Spot padded line items, deposit traps, and the eight red flags that signal a bad contractor — before signing.",
            },
            {
              href: "/diy-or-hire",
              eyebrow: "Want to DIY",
              title: "Should I do it myself?",
              blurb:
                "Honest DIY-vs-pro verdicts on real jobs, with cost comparisons and safety thresholds.",
            },
            {
              href: "/costs",
              eyebrow: "Need a fair cost",
              title: "What should this repair cost?",
              blurb:
                "Dated 2026 cost ranges with labor, materials, and permits broken out. No vague \"$500 to $5,000\" answers.",
            },
            {
              href: "/home-inspection-repairs",
              eyebrow: "Selling a house",
              title: "Which repairs do I have to make?",
              blurb:
                "What lenders require, what buyers can ask for, and when a closing credit beats a rushed contractor visit.",
            },
            {
              href: "/emergency-repairs",
              eyebrow: "Something's leaking / smoking / dead",
              title: "What do I do RIGHT NOW?",
              blurb:
                "First-10-minutes guidance on toilet overflows, burst pipes, smoking outlets, and ceiling leaks — what to shut off and when to call a pro.",
            },
            {
              href: "/tools",
              eyebrow: "Need to buy the right tool",
              title: "What part or tool do I actually need?",
              blurb:
                "Product guides matched to specific repair jobs — drain snakes, moisture meters, smoke alarms, more.",
            },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group block rounded-lg border border-ink-200 bg-white p-5 no-underline transition-all hover:border-navy-700 hover:shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                {c.eyebrow}
              </p>
              <p className="mt-2 font-serif text-lg text-navy-900 leading-snug group-hover:text-navy-700">
                {c.title}
              </p>
              <p className="mt-2 text-sm text-ink-700 leading-relaxed">
                {c.blurb}
              </p>
              <p className="mt-3 text-xs font-semibold text-navy-700 group-hover:text-navy-900">
                Go →
              </p>
            </Link>
          ))}
        </div>
      </Section>

      {/* ==============================================================
           POPULAR REPAIR DECISIONS — the primary findability section.
           Placed immediately after the TrustBar so a visitor arriving
           with a specific problem in mind sees direct article links
           before any category browsing. Manually curated order (see
           featuredDecisionSlugs above) emphasizes highest-intent jobs.
           ============================================================== */}
      {featuredDecisions.length > 0 && (
        <Section padding="xl" className="bg-white">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
                Popular repair decisions
              </p>
              <h2 className="mt-2 font-serif text-3xl md:text-4xl text-navy-900 leading-tight">
                Find your answer in one click.
              </h2>
              <p className="mt-3 text-ink-700 leading-relaxed">
                Direct pathways to the repair questions homeowners actually
                ask — not just category pages. Pick the job you&apos;re facing
                and go straight to the verdict, with a DIY-vs-pro cost
                comparison and safety notes.
              </p>
            </div>
            <Link
              href="/diy-or-hire"
              className="shrink-0 text-sm font-semibold text-navy-700 hover:text-navy-900 border-b-2 border-amber-500 pb-0.5"
            >
              All decision guides →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredDecisions.map((a) => (
              <Card
                key={a.frontmatter.slug}
                href={a.path}
                eyebrow="Decision guide"
                title={a.frontmatter.title}
                description={a.frontmatter.description}
              />
            ))}
          </div>
        </Section>

      )}

      {/* ==============================================================
           OUTDOOR POWER EQUIPMENT — directly under Popular repair decisions
           (moved up 15 Dec 2026 so it is easy to find in snow and storm season).
           Nothing in the hero or above it changes. Links to the hub
           (/outdoor-power), the snow blower tool and the equipment guides.
           ============================================================== */}
      <Section padding="xl" className="bg-ink-50">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Outdoor power equipment
          </p>
          <h2 className="mt-2 font-serif text-3xl md:text-4xl text-navy-900 leading-tight">
            Outdoor Power Equipment Troubleshooting &amp; Repair
          </h2>
          <p className="mt-4 text-ink-700 leading-relaxed">
            Snow blower, mower, trimmer, chainsaw, generator or pressure washer not working? Find the cause
            first, then buy the right part. Step-by-step checks in the order to try them, with the safety
            step for each.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          <Link
            href="/tools/snow-blower-troubleshooter"
            className="block rounded-lg border border-ink-200 bg-white p-6 no-underline transition-colors hover:border-navy-300 hover:shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">Troubleshooter</p>
            <h3 className="mt-2 font-serif text-xl leading-snug text-navy-900">Snow Blower Troubleshooter</h3>
            <p className="mt-2 text-sm text-ink-600 leading-relaxed">
              Won&apos;t start, won&apos;t throw, auger not turning. Pick your machine type and get the checks in order.
            </p>
          </Link>
          <Link
            href="/advice/lawn-mower-wont-start"
            className="block rounded-lg border border-ink-200 bg-white p-6 no-underline transition-colors hover:border-navy-300 hover:shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">Guide</p>
            <h3 className="mt-2 font-serif text-xl leading-snug text-navy-900">Lawn mower won&apos;t start</h3>
            <p className="mt-2 text-sm text-ink-600 leading-relaxed">
              Old gas, a closed fuel valve, the blade bar, a dirty plug or air filter. The checks in order.
            </p>
          </Link>
          <Link
            href="/advice/generator-wont-start"
            className="block rounded-lg border border-ink-200 bg-white p-6 no-underline transition-colors hover:border-navy-300 hover:shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">Guide</p>
            <h3 className="mt-2 font-serif text-xl leading-snug text-navy-900">Portable generator won&apos;t start</h3>
            <p className="mt-2 text-sm text-ink-600 leading-relaxed">
              Low oil, a closed fuel valve, the choke setting, old fuel. The checks in order.
            </p>
          </Link>
        </div>
        <p className="mt-6">
          <Link
            href="/outdoor-power"
            className="text-sm font-semibold text-navy-700 hover:text-navy-900 border-b-2 border-amber-500 pb-0.5"
          >
            All outdoor power equipment guides and tools →
          </Link>
        </p>
      </Section>

      {/* ==============================================================
           PILLARS — primary entry points for category browsing.
           Auto-renders site.pillars so adding a new pillar appears here.
           Eyebrow labels map per slug; falls back to "Browse" for safety.
           ============================================================== */}
      <Section padding="xl" className="bg-white border-t border-ink-100">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Or browse by category
          </p>
          <h2 className="mt-2 font-serif text-3xl md:text-4xl text-navy-900 leading-tight">
            Every homeowner decision, in one place.
          </h2>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {site.pillars.map((p) => {
            const eyebrowMap: Record<string, string> = {
              "diy-or-hire": "Decide",
              costs: "Budget",
              advice: "Vet",
              "home-inspection-repairs": "Negotiate",
              "senior-home-safety": "Age in place",
              "emergency-repairs": "Act fast",
              "what-is-this": "Identify",
            };
            return (
              <Card
                key={p.slug}
                href={p.href}
                eyebrow={eyebrowMap[p.slug] ?? "Browse"}
                title={p.name}
                description={p.description}
              />
            );
          })}
        </div>
        <div className="mt-8 rounded-md bg-amber-50 border border-amber-200 px-5 py-4 text-sm text-ink-800 leading-relaxed">
          <strong className="font-semibold text-navy-900">
            Buying or selling?
          </strong>{" "}
          Start with{" "}
          <Link
            href="/home-inspection-repairs"
            className="text-navy-700 hover:text-navy-900 underline decoration-amber-500"
          >
            inspection-report repair guidance
          </Link>{" "}
          and{" "}
          <Link
            href="/contractor-red-flags"
            className="text-navy-700 hover:text-navy-900 underline decoration-amber-500"
          >
            contractor red flags
          </Link>{" "}
          before signing anything.
        </div>
      </Section>

      {/* ==============================================================
           SEASONAL MAINTENANCE — actionable, ties into calendar lead magnet.
           ============================================================== */}
      <Section padding="xl" className="bg-ink-50">
        <SeasonalChecklist />
      </Section>

      {/* ==============================================================
           CATEGORY BENTO — visual browse by home system.
           ============================================================== */}
      <Section padding="xl" className="bg-white">
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Browse by system
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl text-navy-900 leading-tight">
              Diagnose the problem. Start with the right guide.
            </h2>
          </div>
          <Link
            href="/advice"
            className="shrink-0 text-sm font-semibold text-navy-700 hover:text-navy-900 border-b-2 border-amber-500 pb-0.5"
          >
            See all repair guides →
          </Link>
        </div>
        <CategoryGrid />
      </Section>

      {/* ==============================================================
           PROBLEM SHORTCUTS — a second findability layer for visitors who
           scrolled past the hero and didn't pick a Popular repair decision.
           These are problem-phrased (how a homeowner describes the issue),
           not topic-phrased — distinct intent from the hero shortcut strip.
           Pill styling keeps visual weight low so this never overpowers
           the Category Grid above or the Buying Guides below.
           ============================================================== */}
      <Section padding="lg" className="bg-white border-t border-ink-100">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Got a specific problem right now?
            </p>
            <h2 className="mt-2 font-serif text-2xl md:text-3xl text-navy-900 leading-tight">
              Jump straight to the troubleshooting guide.
            </h2>
          </div>
          <Link
            href="/advice"
            className="shrink-0 text-sm font-semibold text-navy-700 hover:text-navy-900 border-b-2 border-amber-500 pb-0.5"
          >
            All troubleshooting guides →
          </Link>
        </div>
        <div className="mt-8 flex flex-wrap gap-2.5">
          {[
            { phrase: "Breaker keeps tripping", href: "/advice/breaker-keeps-tripping" },
            { phrase: "AC isn't cooling", href: "/advice/ac-not-cooling" },
            { phrase: "Water heater is leaking", href: "/advice/water-heater-leaking" },
            { phrase: "GFCI won't reset", href: "/advice/gfci-outlet-keeps-tripping" },
            { phrase: "Sump pump not working", href: "/advice/sump-pump-not-working" },
            { phrase: "Ceiling water stain", href: "/advice/ceiling-water-stain" },
            { phrase: "Toilet leaking at base", href: "/advice/toilet-leaking-at-the-base" },
            { phrase: "Faucet is dripping", href: "/advice/faucet-dripping" },
            { phrase: "Drywall damage after a leak", href: "/advice/drywall-damage-after-a-leak" },
          ].map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="inline-flex items-center rounded-full border border-ink-300 bg-white px-4 py-2 text-sm text-navy-700 no-underline transition-colors hover:border-navy-700 hover:text-navy-900 hover:bg-ink-50"
            >
              {p.phrase}
            </Link>
          ))}
        </div>
      </Section>

      {/* ==============================================================
           INSPECTION REPORT HUB — entry point for buyers and sellers
           arriving with a report in hand. High-intent audience, so it
           gets its own section rather than a link buried in the footer.
           ============================================================== */}
      <Section padding="xl" className="bg-navy-900">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-400">
              Just got an inspection report?
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl text-white leading-tight">
              See a real inspection report, finding by finding.
            </h2>
            <p className="mt-4 text-ink-200 leading-relaxed">
              A real report, shared as an educational sample with all
              identifying details removed. Every deficiency is translated into
              plain English with a typical cost range and a straight answer on
              whether it&apos;s a DIY job or a call to a pro.
            </p>
            <Link
              href="/resources/sample-home-inspection-report"
              className="mt-6 inline-flex items-center rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-navy-900 no-underline transition-colors hover:bg-amber-400"
            >
              Open the sample report →
            </Link>
          </div>
          <div className="grid gap-3">
            {[
              {
                href: "/advice/home-inspection-what-must-be-fixed",
                title: "What actually has to be fixed",
                blurb: "Sorting findings into safety items, negotiating points, and things to ignore.",
              },
              {
                href: "/advice/pre-inspection-checklist-for-sellers",
                title: "Selling? Fix these first",
                blurb: "The cheap items that make buyers assume bigger problems.",
              },
              {
                href: "/advice/no-main-disconnect-electrical-panel",
                title: "Panel flagged on your report?",
                blurb: "No main disconnect, open knockouts, and unlabeled breakers explained.",
              },
            ].map((c) => (
              <Link
                key={c.href}
                href={c.href}
                className="group block rounded-lg border border-white/15 bg-white/5 p-5 no-underline transition-colors hover:border-amber-400/60 hover:bg-white/10"
              >
                <h3 className="font-serif text-lg text-white leading-snug">
                  {c.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-300 leading-relaxed">
                  {c.blurb}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* ==============================================================
           BUYING GUIDES — surface the 6 Tools pages.
           ============================================================== */}
      <Section padding="xl" className="bg-ink-50">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Buying guides
          </p>
          <h2 className="mt-2 font-serif text-3xl md:text-4xl text-navy-900 leading-tight">
            The tools worth owning — and the ones to skip
          </h2>
          <p className="mt-3 text-ink-700 leading-relaxed">
            Category-level picks for the gear that actually earns a spot in a
            homeowner&apos;s toolbox. Honest notes on what to look for and
            what isn&apos;t worth buying.
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {featuredGuides.map((g) => (
            <Link
              key={g.href}
              href={g.href}
              className="group block rounded-lg bg-white p-6 no-underline transition-shadow hover:shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                Buying guide
              </p>
              <h3 className="mt-2 font-serif text-lg text-navy-900 leading-snug">
                {g.title}
              </h3>
              <p className="mt-2 text-sm text-ink-700 leading-relaxed">
                {g.blurb}
              </p>
              <span className="mt-4 inline-block text-xs font-semibold text-navy-700 group-hover:text-navy-900">
                Read the guide →
              </span>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-sm">
          <Link href="/tools" className="no-underline text-navy-700 hover:text-navy-900">
            See every buying guide →
          </Link>
        </p>

        {/* Free homeowner forms: subtle, contextually relevant to
            visitors who just saw product picks and may be considering
            hiring out. Never the primary homepage CTA — repair decisions
            stay above this. */}
        <div className="mt-12 max-w-3xl">
          <FreeFormCTA
            title="Hiring a contractor? Start with a written scope."
            description="Fill in the scope sheet once and give a copy to every bidder. Keep the change-order form for anything that gets added after work starts."
            href="/downloads/scope-of-work-sheet.pdf"
            linkText="Download the scope-of-work sheet (PDF)"
            secondHref="/downloads/change-order-form.pdf"
            secondLinkText="Download the change-order form (PDF)"
          />
        </div>
      </Section>

      {/* ==============================================================
           FEATURED ADVICE — deep-dive reading on costs + advice.
           ============================================================== */}
      <Section padding="xl" className="bg-white">
        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              What things cost
            </p>
            <h2 className="mt-2 font-serif text-2xl md:text-3xl text-navy-900 leading-tight">
              Real 2026 cost ranges, with the math shown
            </h2>
            <div className="mt-6 space-y-4">
              {featuredCosts.map((a) => (
                <Link
                  key={a.frontmatter.slug}
                  href={a.path}
                  className="block rounded-md p-4 -mx-4 no-underline transition-colors hover:bg-ink-50"
                >
                  <p className="font-serif text-lg text-navy-900 leading-snug">
                    {a.frontmatter.title}
                  </p>
                  <p className="mt-1 text-sm text-ink-700 leading-relaxed line-clamp-2">
                    {a.frontmatter.description}
                  </p>
                </Link>
              ))}
            </div>
            <p className="mt-6 text-sm">
              <Link href="/costs" className="no-underline text-navy-700 hover:text-navy-900">
                All cost guides →
              </Link>
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
              Consumer advocacy
            </p>
            <h2 className="mt-2 font-serif text-2xl md:text-3xl text-navy-900 leading-tight">
              The advice other sites can&apos;t publish
            </h2>
            <div className="mt-6 space-y-4">
              {featuredAdvice.map((a) => (
                <Link
                  key={a.frontmatter.slug}
                  href={a.path}
                  className="block rounded-md p-4 -mx-4 no-underline transition-colors hover:bg-ink-50"
                >
                  <p className="font-serif text-lg text-navy-900 leading-snug">
                    {a.frontmatter.title}
                  </p>
                  <p className="mt-1 text-sm text-ink-700 leading-relaxed line-clamp-2">
                    {a.frontmatter.description}
                  </p>
                </Link>
              ))}
            </div>
            <p className="mt-6 text-sm">
              <Link href="/advice" className="no-underline text-navy-700 hover:text-navy-900">
                All advice →
              </Link>
            </p>
          </div>
        </div>
      </Section>

      {/* ==============================================================
           TRUST / ABOUT — honest independence claim, real author.
           Replaces the fake-testimonial section from the Stitch design.
           ============================================================== */}
      <Section padding="xl" className="bg-ink-50">
        <div className="grid gap-12 md:grid-cols-2 items-start">
          <WhatWeDontDo />
          <div className="rounded-lg bg-white p-8 md:p-10">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 rounded-full overflow-hidden ring-1 ring-ink-300">
                <Image
                  src={kenHoven.photo}
                  alt={kenHoven.name}
                  width={64}
                  height={64}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                  Written by
                </p>
                <p className="mt-0.5 font-serif text-xl text-navy-900">
                  {kenHoven.name}
                </p>
                <p className="text-sm text-ink-600">{kenHoven.role}</p>
              </div>
            </div>
            <p className="mt-6 text-ink-800 leading-relaxed">
              FixItReal is an independent publisher, not a contractor directory
              or an affiliate farm. Every article is researched and written
              before any product link is considered. Cost ranges are dated.
              Safety framing is honest, not performative.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm">
              <Link
                href={kenHoven.url}
                className="font-semibold text-navy-700 hover:text-navy-900 border-b-2 border-amber-500 pb-0.5"
              >
                Meet the author →
              </Link>
              <Link
                href="/about/editorial-standards"
                className="font-semibold text-navy-700 hover:text-navy-900 border-b-2 border-amber-500 pb-0.5"
              >
                Editorial standards →
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* ==============================================================
           NEWSLETTER / CALENDAR — lead magnet.
           ============================================================== */}
      <Section padding="xl" className="bg-white">
        <NewsletterBlock />
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript(
          itemListSchema({
            name: "FixItReal popular home repair decisions",
            description:
              "The repair decisions homeowners arrive at FixItReal most often trying to make.",
            url: "/",
            items: featuredDecisions.map((a) => ({
              name: a.frontmatter.title,
              url: a.path,
            })),
          })
        )}
      />
    </>
  );
}
