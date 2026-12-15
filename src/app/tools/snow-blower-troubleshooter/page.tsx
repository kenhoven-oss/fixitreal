import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { SnowBlowerTroubleshooter } from "@/components/tools/SnowBlowerTroubleshooter";
import {
  StageTypesDiagram,
  ShearPinDiagram,
  StartingControlsDiagram,
} from "@/components/tools/snow-blower/Diagrams";
import { PartsSearchLinks } from "@/components/outdoor-power/PartsSearchLinks";
import { buildMetadata } from "@/lib/metadata";
import { faqSchema, jsonLdScript, webApplicationSchema } from "@/lib/jsonld";
import { SOURCES } from "@/lib/snow-blower/compat";
import { SYMPTOMS } from "@/lib/snow-blower/symptoms";
import { CAUSES } from "@/lib/snow-blower/causes";

export const metadata = buildMetadata({
  title: "Snow Blower Troubleshooting Tool: Diagnose It Step by Step",
  description:
    "Pick your snow blower type and the problem: no start, surging, no throw, a stuck auger or a dead battery. Get safe checks in order, with sources.",
  path: "/tools/snow-blower-troubleshooter",
});

const FAQ = [
  {
    question: "Why won't my snow blower start?",
    answer:
      "On a gas machine the usual suspects are the starting controls (key, fuel valve, choke, primer), old fuel, a flooded engine and the spark plug. Manufacturer troubleshooting tables from Toro and Husqvarna list these first. Use the tool above to get the checks in order for your machine type.",
  },
  {
    question: "Is it safe to clear a clog with my hand if the engine is off?",
    answer:
      "No. The U.S. Consumer Product Safety Commission advises stopping the engine and using a clean-out tool or a long stick, never your hands or feet. A stopped auger can still be under belt tension, so power the machine down and keep your hands out of the chute and auger housing.",
  },
  {
    question: "Can I use a regular bolt if a shear pin breaks?",
    answer:
      "No. Use the shear pin made for your machine. Cub Cadet specifically says to use OEM pins and never a standard bolt. A bolt does not break when the auger jams, so the force goes into the gearbox instead.",
  },
  {
    question: "How old can the fuel be?",
    answer:
      "Check your manual. Toro's manuals call for fresh fuel no more than 30 days old, and Husqvarna specifies fresh unleaded fuel of at least 87 octane with no more than 10% ethanol. Fuel left in the tank over the summer is a common cause of a no-start.",
  },
  {
    question: "Why does my battery snow blower shut off in heavy snow?",
    answer:
      "Cordless machines have protective cutoffs for overload and overheating. Snow Joe's guidance is to release the trigger, remove the batteries, let them cool and take narrower passes. Cold batteries also deliver less power, so store and charge them indoors.",
  },
];

export default function SnowBlowerTroubleshooterPage() {
  const sourceRows = SOURCES;
  return (
    <>
      <Section padding="md" size="lg">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            { name: "Tools", href: "/tools" },
            { name: "Snow Blower Troubleshooter", href: "/tools/snow-blower-troubleshooter" },
          ]}
        />
      </Section>

      <Section padding="sm" size="lg">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">The tool</p>
          <h1 className="mt-2 font-serif text-4xl md:text-5xl leading-tight text-navy-900">
            Snow blower troubleshooter
          </h1>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink-700">
            <p>
              Tell us what kind of machine you have and what it is doing. You get the checks to try, in order, with
              the safety steps that go with each one and what to do if it does not work.
            </p>
            <p>
              Every check comes from a manufacturer manual, a manufacturer support page or U.S. Consumer Product
              Safety Commission guidance, and each one lists its sources. We do not show repair costs or part prices
              here because we have not verified them. The order is a judgment about what is cheapest and safest to
              check first, not a statistic about how often each fault happens.
            </p>
          </div>
        </div>
      </Section>

      <Section padding="md" size="lg">
        <SnowBlowerTroubleshooter />
      </Section>

      <Section padding="md" size="lg">
        <div className="max-w-3xl">
          <h2 className="font-serif text-2xl text-navy-900">Know your machine</h2>
          <p className="mt-3 text-ink-700">
            The number of stages changes which parts can fail, so it changes which checks apply.
          </p>
          <StageTypesDiagram />
          <h3 className="mt-6 font-serif text-xl text-navy-900">Gas starting controls</h3>
          <StartingControlsDiagram />
          <h3 className="mt-6 font-serif text-xl text-navy-900">Where the shear pins are on a two-stage machine</h3>
          <ShearPinDiagram />
        </div>
      </Section>

      <Section padding="md" size="lg">
        <div className="max-w-3xl">
          <h2 className="font-serif text-2xl text-navy-900">What the tool covers</h2>
          <p className="mt-3 text-ink-700">
            These are the problems the tool walks through, with the checks for each. You can read them here without
            using the tool.
          </p>
          <div className="mt-6 space-y-8">
            {SYMPTOMS.map((s) => {
              const ids = new Set(s.causes.map((c) => c.causeId));
              const causes = CAUSES.filter((c) => ids.has(c.id)).filter((c) => c.id !== "see-dealer-gas");
              return (
                <div key={s.id}>
                  <h3 className="font-serif text-xl text-navy-900">
                    {s.label}{" "}
                    <span className="text-base font-normal text-ink-500">
                      ({s.power.map((p) => (p === "gas" ? "gas" : p === "battery" ? "battery" : "corded")).join(", ")})
                    </span>
                  </h3>
                  <p className="mt-1 text-ink-600">{s.hint}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-ink-700">
                    {causes.map((c) => (
                      <li key={c.id}>{c.title}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </Section>

      <Section padding="md" size="lg">
        <div className="max-w-3xl">
          <h2 className="font-serif text-2xl text-navy-900">Replacement parts, after you have found the fault</h2>
          <p className="mt-3 text-ink-700">
            Use the tool first. If it points to a worn or broken part, these are searches for the parts people
            most often need, with what to check before you order. They are not a list of what you should buy.
          </p>
          <PartsSearchLinks group="snow-blower-wear" intro showSources={false} title="Snow blower parts: check before you buy" />
          <p className="text-ink-700">
            More guides for mowers, trimmers, chainsaws, generators and pressure washers are in the{" "}
            <Link href="/outdoor-power" className="underline decoration-amber-500">
              outdoor power equipment hub
            </Link>
            .
          </p>
        </div>
      </Section>

      <Section padding="md" size="lg">
        <div className="max-w-3xl">
          <h2 className="font-serif text-2xl text-navy-900">Common questions</h2>
          <dl className="mt-4 space-y-5">
            {FAQ.map((f) => (
              <div key={f.question}>
                <dt className="font-semibold text-ink-900">{f.question}</dt>
                <dd className="mt-1 text-ink-700">{f.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section padding="md" size="lg">
        <div className="max-w-3xl">
          <h2 className="font-serif text-2xl text-navy-900">How this tool was built</h2>
          <div className="mt-3 space-y-3 text-ink-700">
            <p>
              The checks and the order come from the sources below. Where a point rested only on a retailer or
              parts-seller page, the text says so or leaves the point out. Brand and machine-type pairings include only
              combinations we confirmed on the manufacturer&apos;s or a retailer&apos;s own pages, and every brand
              list has an &ldquo;Other / not listed&rdquo; choice.
            </p>
            <p>
              Your choices stay in your browser. They go in the page address after the # sign, which is not sent to
              our server, so you can bookmark a result. The model number is never saved. If you tap Yes or No on
              &ldquo;Did this solution fix your problem?&rdquo;, we count only the machine type, the problem, the
              check and your answer, with no personal details.
            </p>
            <p>
              This is general guidance and cannot see your machine. Your owner&apos;s manual and an authorized service
              dealer have the last word. See our{" "}
              <a href="/about/methodology" className="underline decoration-amber-500">
                methodology
              </a>{" "}
              and{" "}
              <a href="/corrections" className="underline decoration-amber-500">
                corrections
              </a>{" "}
              pages, and tell us if a step is wrong.
            </p>
          </div>
          <h3 className="mt-8 font-serif text-xl text-navy-900">Sources</h3>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-ink-700">
            {sourceRows.map((s) => (
              <li key={s.id}>
                <a href={s.url} rel="noopener noreferrer" target="_blank" className="underline">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          webApplicationSchema({
            name: "FixItReal Snow Blower Troubleshooter",
            description:
              "Pick a snow blower type and symptom to get ordered, sourced checks with safety steps. Runs in your browser.",
            url: "/tools/snow-blower-troubleshooter",
          }),
          faqSchema(FAQ),
        ])}
      />
    </>
  );
}
