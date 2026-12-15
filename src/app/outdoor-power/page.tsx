import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Card } from "@/components/ui/Card";
import { buildMetadata } from "@/lib/metadata";
import { jsonLdScript, collectionPageSchema, itemListSchema } from "@/lib/jsonld";
import { loadArticle } from "@/lib/articles-loader";
import { HUB_EQUIPMENT, HUB_PATH, HUB_SHARED_GUIDES } from "@/content/outdoor-power-hub";
import { PartsSearchLinks } from "@/components/outdoor-power/PartsSearchLinks";

const TITLE = "Outdoor power equipment troubleshooting and repair";
const DESCRIPTION =
  "Diagnose snow blowers, mowers, trimmers, chainsaws, generators and pressure washers before you buy a part. Step-by-step guides, a troubleshooter, safety rules.";

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: HUB_PATH });

type Resolved = { slug: string; title: string; description: string };

async function resolve(slugs: string[]): Promise<Resolved[]> {
  const out: Resolved[] = [];
  for (const slug of slugs) {
    const a = await loadArticle("advice", slug);
    // A registry entry without a live article must fail the build, not ship a dead link.
    if (!a) throw new Error(`/outdoor-power: no article at advice/${slug}`);
    out.push({ slug, title: a.frontmatter.title, description: a.frontmatter.description });
  }
  return out;
}

export default async function OutdoorPowerHub() {
  const sections = await Promise.all(
    HUB_EQUIPMENT.map(async (e) => ({ e, guides: await resolve(e.guides) }))
  );
  const shared = await resolve(HUB_SHARED_GUIDES);

  const allGuides = [...sections.flatMap((s) => s.guides), ...shared];
  const tools = sections.flatMap((s) => (s.e.tool ? [s.e.tool] : []));

  const schema = [
    collectionPageSchema({
      name: TITLE,
      description: DESCRIPTION,
      url: HUB_PATH,
      hasPart: allGuides.map((g) => ({ name: g.title, url: `/advice/${g.slug}` })),
    }),
    itemListSchema({
      name: "Outdoor power equipment guides and tools",
      url: HUB_PATH,
      items: [
        ...tools.map((t) => ({ name: t.title, url: t.href })),
        ...allGuides.map((g) => ({ name: g.title, url: `/advice/${g.slug}` })),
      ],
    }),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />

      <Section padding="md" size="lg">
        <Breadcrumb items={[{ name: "Home", href: "/" }, { name: "Outdoor power equipment", href: HUB_PATH }]} />
      </Section>

      <Section padding="sm" size="lg">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Outdoor power equipment</p>
          <h1 className="mt-2 font-serif text-4xl md:text-5xl text-navy-900 leading-tight">
            Troubleshooting and repair for the engines in your garage
          </h1>
          <p className="article-lede lead mt-6 text-lg text-ink-700 leading-relaxed">
            Most small engines that will not start have one of a few simple problems: old fuel, a blocked fuel
            path, a fouled spark plug, a safety control that is not set, or a clogged air filter. Find which one
            before you buy anything. These guides give the checks in the order to try them, with the safety step
            for each, and tell you when the job belongs with a dealer.
          </p>
          <p className="mt-4 text-ink-700 leading-relaxed">
            The first thing every guide asks for is your model number. Parts, belts, pins and filters differ by
            model and engine, so{" "}
            <Link href="/advice/small-engine-model-number" className="text-navy-700 underline">
              find your model and engine number
            </Link>{" "}
            before you start.
          </p>
        </div>
      </Section>

      {/* Featured: the only interactive troubleshooter so far */}
      {tools.length > 0 && (
        <Section padding="md" size="lg">
          <h2 className="font-serif text-2xl text-navy-900">Interactive troubleshooters</h2>
          <p className="mt-2 text-ink-700 max-w-3xl">
            Answer a few questions about what the machine is doing and get the likeliest causes in order. Each
            result links to the guide that explains the fix.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {tools.map((t) => (
              <Card key={t.href} href={t.href} eyebrow={t.eyebrow} title={t.title} description={t.description} />
            ))}
          </div>
        </Section>
      )}

      {/* By equipment */}
      <Section padding="md" size="lg" className="bg-ink-50">
        <h2 className="font-serif text-2xl text-navy-900">Browse by equipment</h2>
        <div className="mt-8 space-y-12">
          {sections.map(({ e, guides }) => (
            <section key={e.id} id={e.id} aria-labelledby={`${e.id}-h`}>
              <h3 id={`${e.id}-h`} className="font-serif text-xl text-navy-900">
                {e.name}
              </h3>
              <p className="mt-1 text-sm text-ink-600 max-w-3xl">{e.blurb}</p>
              {e.tool && (
                <p className="mt-3 text-sm">
                  <Link href={e.tool.href} className="font-semibold text-navy-700 underline decoration-amber-500">
                    Use the {e.tool.title.toLowerCase()}
                  </Link>{" "}
                  <span className="text-ink-600">to get the checks in order for your machine.</span>
                </p>
              )}
              {guides.length > 0 && (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {guides.map((g) => (
                    <Card key={g.slug} href={`/advice/${g.slug}`} eyebrow="Guide" title={g.title} description={g.description} />
                  ))}
                </div>
              )}
              {e.planned && e.planned.length > 0 && (
                <p className="mt-3 text-xs text-ink-500">
                  Planned, not yet written: {e.planned.join("; ")}.
                </p>
              )}
            </section>
          ))}
        </div>
      </Section>

      {/* Shared small-engine basics */}
      <Section padding="md" size="lg">
        <h2 className="font-serif text-2xl text-navy-900">Small-engine basics that apply to all of them</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {shared.map((g) => (
            <Card key={g.slug} href={`/advice/${g.slug}`} eyebrow="Guide" title={g.title} description={g.description} />
          ))}
        </div>
      </Section>

      {/* Safety principles */}
      <Section padding="md" size="lg" className="bg-ink-50">
        <div className="max-w-3xl">
          <h2 className="font-serif text-2xl text-navy-900">Rules that apply before you touch any of them</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-700 leading-relaxed">
            <li>
              <strong className="text-navy-900">Stop the engine and take the key out or pull the spark plug wire</strong>{" "}
              before you reach near a blade, auger, belt or chain. Wait for moving parts to stop.
            </li>
            <li>
              <strong className="text-navy-900">Never put your hand into a chute, auger or discharge opening</strong> to
              clear a jam. Use the clearing tool that came with the machine, with the engine off.
            </li>
            <li>
              <strong className="text-navy-900">Fuel is flammable.</strong> Work outdoors with the engine cool, no flame
              or spark nearby, and store fuel in a container made for it.
            </li>
            <li>
              <strong className="text-navy-900">Never run an engine in a garage, shed or basement,</strong> even with the
              door open. Generators in particular go outdoors, well away from windows, doors and vents, because the
              exhaust carries carbon monoxide.
            </li>
            <li>
              <strong className="text-navy-900">Use the part your manual names.</strong> Shear pins, belts, starters and
              safety switches are there to protect you and the machine. Never swap in a part that does something else,
              and never bypass a safety switch.
            </li>
          </ul>
          <p className="mt-4 text-sm text-ink-600">
            Each guide carries its own warnings for its specific job. When a guide says to stop and call a dealer,
            that is the advice, not a hedge.
          </p>
        </div>
      </Section>

      {/* Parts */}
      <Section padding="md" size="lg">
        <div className="max-w-3xl">
          <h2 className="font-serif text-2xl text-navy-900">Replacement parts: diagnose first, then buy</h2>
          <p className="mt-2 text-ink-700 leading-relaxed">
            We are not a parts store, and we cannot know your exact model. These are search links for the parts the
            guides send people to buy most often. Each comes with what to check before you order.
          </p>
        </div>
        <div className="max-w-3xl">
          <PartsSearchLinks
            intro
            showSources={false}
            title="Common parts, with what to check first"
            parts={["shear-pins", "spark-plug", "carburetor", "fuel-filter", "drive-belt", "auger-belt", "starter", "scraper-bar", "skid-shoes"]}
          />
        </div>
      </Section>

      {/* How we write */}
      <Section padding="md" size="lg" className="bg-ink-50">
        <div className="max-w-3xl">
          <h2 className="font-serif text-2xl text-navy-900">How we write these</h2>
          <p className="mt-2 text-ink-700 leading-relaxed">
            Each guide is built from the manufacturer&apos;s own manuals and support pages, and says where it is
            general rather than model-specific. We do not publish part numbers or claim a part fits your machine,
            because we cannot check that. Read{" "}
            <Link href="/about/editorial-standards" className="text-navy-700 underline">
              our editorial standards
            </Link>{" "}
            and{" "}
            <Link href="/affiliate-disclosure" className="text-navy-700 underline">
              how affiliate links work here
            </Link>
            . If something here is wrong,{" "}
            <Link href="/corrections" className="text-navy-700 underline">
              tell us
            </Link>
            .
          </p>
        </div>
      </Section>
    </>
  );
}
