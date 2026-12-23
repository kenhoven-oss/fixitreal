import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { AffiliateAnchor } from "@/components/ui/AffiliateAnchor";
import { amazonSearch } from "@/lib/amazon";
import { IndicatorLights, OutletTesterDecoder, PrintOutletReference } from "@/components/tools/OutletTesterDecoder";
import { MODELS, RESULTS, LABEL_READINGS, decodePattern, patternDescription } from "@/lib/tools/outlet-decoder";
import { buildMetadata } from "@/lib/metadata";
import { jsonLdScript, webApplicationSchema, faqSchema } from "@/lib/jsonld";

const path = "/tools/outlet-tester-decoder";
const description = "Read your outlet tester's three-light pattern or labeled result, including open hot, open neutral, open ground and reverse polarity. Know when to stop and call an electrician.";

export const metadata = buildMetadata({
  title: "Outlet Tester Results Explained: Interactive Light Decoder",
  description,
  path,
});

const FAQ = [
  { question: "What do the three lights on my outlet tester mean?", answer: "The combination indicates a possible wiring condition, as defined by the chart for the exact tester model. Use that model's legend. This page supports the Klein RT210 and Milwaukee 2223-20 charts and explains labeled results from other models without guessing their light patterns." },
  { question: "Does no light mean the outlet is off and safe to touch?", answer: "No. The supported models associate no lights with an open-hot indication. A lack of supply or another fault may produce a similar reading. Never use this reading as proof that conductors are de-energized." },
  { question: "Does a correct-wiring result prove an outlet is safe?", answer: "No. Three-light testers cannot establish ground quality or identify all combinations of defects, and they may miss swapped neutral and grounding conductors. If you suspect a problem, consult a qualified electrician." },
  { question: "Why might a plug-in GFCI tester not trip a GFCI?", answer: "An older two-wire circuit without an equipment ground can cause a misleading result. The tester's lights do not establish whether GFCI protection works. Follow the device manufacturer's guidance and get a qualified electrician to investigate an unexpected result." },
  { question: "Can I swap two wires based on the tester's result?", answer: "No. Other wiring faults can create misleading patterns, and wiring may remain energized. Stop using a suspect outlet and have a qualified electrician identify the actual fault." },
];

export default function OutletTesterDecoderPage() {
  return (
    <>
      <Section padding="md" size="lg">
        <Breadcrumb items={[{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }, { name: "Outlet Tester Decoder", href: path }]} />
      </Section>
      <Section padding="sm" size="lg">
        <div className="mx-auto max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-700">Electrical troubleshooting tool</p>
          <h1 className="mt-2 font-serif text-4xl leading-tight text-navy-900 md:text-5xl">Outlet tester results explained</h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-700">{description}</p>
          <p className="mt-3 text-sm text-ink-600">For common indoor North American 120 V, three-slot receptacles. Interpret an existing reading; this is not an electrical test, diagnosis, clearance to use an outlet, or repair instruction.</p>
        </div>
      </Section>
      <Section padding="md" size="lg">
        <OutletTesterDecoder />
      </Section>
      <Section padding="md" size="lg">
        <div className="mx-auto max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-serif text-2xl text-navy-900">Outlet tester light reference</h2>
            <PrintOutletReference />
          </div>
          <p className="mt-3 text-ink-700">These model-specific patterns are interpreted from the linked manufacturer charts. Each row describes an indication, not a confirmed wiring diagnosis. Confirm the exact model, chart and orientation before interpreting lights. The separate GFCI indicator is not part of these patterns.</p>
          <p className="mt-3 rounded-md bg-amber-50 p-3 text-sm text-ink-900"><strong>Important:</strong> A normal result does not prove an outlet is safe. No lights do not establish the absence of voltage. Do not troubleshoot by opening or rewiring an outlet yourself based on a three-light reading.</p>
          {MODELS.map((model) => (
            <div key={model.id} className="mt-6 break-inside-avoid">
              <h3 className="font-serif text-xl text-navy-900">{model.name}</h3>
              <p className="mt-1 text-sm text-ink-600"><a className="underline" href={model.manual} target="_blank" rel="noopener noreferrer">Manufacturer manual and chart</a></p>
              <table className="mt-3 w-full border-collapse text-left text-sm">
                <caption className="sr-only">{model.name} light indications, left to right</caption>
                <thead><tr className="border-b-2 border-ink-300"><th scope="col" className="p-2">Wiring lights</th><th scope="col" className="p-2">Reported indication</th></tr></thead>
                <tbody>
                  {["000", "001", "010", "011", "101", "110"].map((pattern) => (
                    <tr key={pattern} className="border-b border-ink-200">
                      <td className="p-2"><span className="print:hidden"><IndicatorLights pattern={pattern} /></span><span className="ml-2 block text-xs sm:inline">{patternDescription(pattern)}</span></td>
                      <td className="p-2 font-medium">{RESULTS[decodePattern(model.id, pattern)].label}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
          <p className="mt-4 text-sm text-ink-700">For any different, unsupported or flashing pattern, consult the exact model manual. Do not infer its meaning from either of these tables.</p>
        </div>
      </Section>
      <Section padding="md" size="lg">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-2xl text-navy-900">What each outlet tester result can indicate</h2>
          <div className="mt-4 divide-y divide-ink-200 rounded-lg border border-ink-200">
            {LABEL_READINGS.map((key) => (
              <section key={key} className="p-4 sm:p-5">
                <h3 className="text-lg font-semibold text-navy-900">{RESULTS[key].label}</h3>
                <p className="mt-2 leading-relaxed text-ink-700">{RESULTS[key].meaning}</p>
                <p className="mt-2 leading-relaxed text-ink-800"><strong>Next step:</strong> {RESULTS[key].action}</p>
                {RESULTS[key].guide && <Link className="mt-2 inline-block font-semibold underline" href={RESULTS[key].guide.href}>{RESULTS[key].guide.label}</Link>}
              </section>
            ))}
          </div>
        </div>
      </Section>
      <Section padding="md" size="lg">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-2xl text-navy-900">Related repair and cost guides</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {[
              { href: "/costs/electrician-service-call", title: "Electrician service call costs", body: "Understand typical professional diagnostic fees, after-hours differences and how quotes are structured." },
              { href: "/tools/best-voltage-testers-for-homeowners", title: "Voltage and outlet tester buying guide", body: "Compare tool types and their limitations before buying a tester." },
              { href: "/advice/exterior-outlet-no-gfci", title: "Exterior outlet with no visible GFCI", body: "Learn why an exterior outlet can have protection upstream and why the configuration needs verification." },
              { href: "/emergency-repairs/outlet-smoking", title: "Smoking outlet: emergency guidance", body: "Read about this urgent hazard and what not to do." },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg border border-ink-200 p-4 hover:border-navy-600">
                <p className="font-semibold text-navy-900 underline">{item.title}</p>
                <p className="mt-2 text-sm text-ink-700">{item.body}</p>
              </Link>
            ))}
          </div>
        </div>
      </Section>
      <Section padding="md" size="lg" className="bg-ink-50 print:hidden">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-2xl text-navy-900">Outlet testers and electrical diagnostic tools</h2>
          <p className="mt-3 text-ink-700">Shopping for a tester for future use? These are model-specific options based on published manufacturer specifications, not hands-on testing. Buying a different tester does not make a suspect outlet safe, and no additional purchase is needed to use this decoder.</p>
          <p className="mt-3 rounded-md border border-ink-200 bg-white px-4 py-3 text-sm text-ink-800">
            <strong>Affiliate disclosure:</strong> As an Amazon Associate I earn from qualifying purchases, at no extra cost to you. The links below are searches for the named models, not verified individual listings. Confirm the model, seller and specifications before buying. See our{" "}
            <Link href="/affiliate-disclosure" className="underline">affiliate disclosure</Link>.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              {
                name: "Klein Tools RT210",
                purpose: "Three-light receptacle tester",
                query: "Klein Tools RT210 GFCI receptacle tester",
                description: "One of the two exact models covered by this decoder. A simple indicator chart; the reading does not establish ground quality or prove an outlet is safe.",
                source: "https://www.kleintools.com/catalog/electrical-testers/gfci-outlet-tester",
              },
              {
                name: "Milwaukee 2223-20",
                purpose: "Three-light receptacle tester",
                query: "Milwaukee 2223-20 GFCI receptacle tester",
                description: "The other model supported by the light-pattern decoder. Match the catalog number and the printed chart rather than assuming another Milwaukee tester uses the same display.",
                source: "https://www.milwaukeetool.com/products/details/gfci-receptacle-tester/2223-20",
              },
              {
                name: "Klein Tools RT250",
                purpose: "Digital display alternative",
                query: "Klein Tools RT250 digital GFCI receptacle tester",
                description: "A readout displays wiring-condition labels and voltage. Use the printed-result mode on this page for recognized labels, not the three-light chart. Some combined fault labels need the exact manual and professional interpretation.",
                source: "https://www.kleintools.com/catalog/electrical-testers/gfci-receptacle-tester-lcd",
              },
              {
                name: "Klein Tools ET310",
                purpose: "Circuit breaker finder",
                query: "Klein Tools ET310 circuit breaker finder",
                description: "A separate tool for identifying a breaker associated with a receptacle. Its indication does not establish absence of voltage, and it is not a substitute for a qualified electrician's diagnosis.",
                source: "https://www.kleintools.com/videos/digital-circuit-breaker-finder-gfci-outlet-tester-et310",
              },
            ].map((product) => (
              <article key={product.name} className="flex flex-col rounded-lg border border-ink-200 bg-white p-5">
                <p className="text-xs font-semibold text-ink-600">{product.purpose}</p>
                <h3 className="mt-1 text-xl font-serif text-navy-900">{product.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-700">{product.description}</p>
                <a href={product.source} target="_blank" rel="noopener noreferrer" className="mt-3 text-sm text-navy-700 underline">Manufacturer specifications</a>
                <AffiliateAnchor
                  href={amazonSearch(product.query)}
                  productName={product.name}
                  placement="outlet-decoder"
                  className="mt-4 inline-flex min-h-11 items-center justify-center rounded-md bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white visited:text-white hover:bg-navy-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-700"
                >
                  Search for {product.name} on Amazon
                </AffiliateAnchor>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm text-ink-600">Always follow the exact tester instructions. Do not use any tool to investigate an outlet with warning signs, and do not rely on an indicator to clear electrical wiring for work.</p>
        </div>
      </Section>
      <Section padding="md" size="lg">
        <div className="mx-auto max-w-4xl">
          <h2 className="font-serif text-2xl text-navy-900">Common questions</h2>
          <dl className="mt-4 space-y-5">
            {FAQ.map((item) => (
              <div key={item.question}>
                <dt className="font-semibold text-ink-900">{item.question}</dt>
                <dd className="mt-1 text-ink-700">{item.answer}</dd>
              </div>
            ))}
          </dl>
          <h2 className="mt-8 font-serif text-2xl text-navy-900">Sources and limitations</h2>
          <p className="mt-3 text-ink-700">The decoder uses only the two named model manuals. The explanation of labeled results is general and does not identify the underlying fault. It cannot examine your wiring or test GFCI protection. Choices are processed in the browser; anonymous tool-use events contain only the result category and interaction type, not an address or personal details.</p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-ink-700">
            {MODELS.map((model) => <li key={model.id}><a href={model.manual} target="_blank" rel="noopener noreferrer" className="underline">{model.name} manufacturer instructions, wiring indication chart and limitations</a></li>)}
            <li><a href="https://www.esfi.org/electrical-safety-dos/" target="_blank" rel="noopener noreferrer" className="underline">Electrical Safety Foundation International: warning signs of wiring problems</a></li>
          </ul>
          <p className="mt-4 text-sm text-ink-600">See our <Link href="/about/methodology" className="underline">methodology</Link> and <Link href="/corrections" className="underline">corrections process</Link>.</p>
        </div>
      </Section>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript([
        webApplicationSchema({ name: "FixItReal Outlet Tester Decoder", description, url: path }),
        faqSchema(FAQ),
      ])} />
    </>
  );
}
