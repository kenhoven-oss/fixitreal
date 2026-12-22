import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildMetadata } from "@/lib/metadata";
import { jsonLdScript, itemListSchema, articleSchema, faqSchema } from "@/lib/jsonld";
import { kenHoven } from "@/content/authors/ken-hoven";
import { RecommendedProductsSection } from "@/components/tools/RecommendedProductsSection";
import { BuyingGuideSections } from "@/components/tools/BuyingGuideSections";
import type { RecommendedProduct } from "@/components/tools/RecommendedProductCard";

const products: RecommendedProduct[] = [
  {
    name: "Moen Flo Smart Water Monitor and Shutoff",
    badge: "Best Overall",
    category: "Flow-sensing smart valve",
    bestFor: "Whole-house protection with leak detection, usage monitoring, and remote shutoff — the most complete system available.",
    whyItMadeTheList: "Flo installs inline on the main supply and learns the house's normal water use. It detects the continuous-flow signature of a burst pipe or running toilet, alerts your phone, and closes the valve automatically. It also runs a nightly pressure test that catches pinhole leaks long before they're visible.",
    keyBuyingNotes: "Sized for 3/4\" and 1\" mains. Requires Wi-Fi and a nearby outlet. Professional installation ($200–$500) is recommended since it means cutting the main; some plumbers install it in an hour. Check your insurer's discount program before buying — it may offset part of the cost.",
    avoidIf: "You rent, or you can't get power and Wi-Fi to the main line location.",
    typicalUse: "Whole-house, permanent.",
    skillLevel: "Advanced — plumber install.",
    riskLevel: "Low once installed.",
    verdict: "The complete solution for a whole house.",
    affiliateUrl: "https://www.amazon.com/dp/B00C03D01Q?tag=fixitreal-20",
    buttonText: "Check price on Amazon",
  },
  {
    name: "Phyn Plus Smart Water Assistant",
    badge: "Best for Pressure-Wave Leak Detection",
    category: "Flow-sensing smart valve",
    bestFor: "Homeowners who want the most sensitive leak detection available, especially for pinhole and slab leaks.",
    whyItMadeTheList: "Phyn measures pressure changes 240 times a second and identifies individual fixtures by their pressure signature — it can tell a running toilet from a shower. That sensitivity makes it particularly good at catching the small, slow leaks that flow-only systems miss. Automatic shutoff and phone alerts are standard.",
    keyBuyingNotes: "Same install requirements as Flo: inline on the main, power, Wi-Fi, professional install recommended. Compare current pricing and subscription terms — both brands have changed their models over time.",
    avoidIf: "You want the simplest possible system — Flo's setup is slightly more straightforward.",
    typicalUse: "Whole-house, permanent.",
    skillLevel: "Advanced — plumber install.",
    riskLevel: "Low.",
    verdict: "The most sensitive detection on the market. Worth considering if slow leaks are the concern.",
    affiliateUrl: "https://www.amazon.com/dp/B0DZ9SBCPX?tag=fixitreal-20",
    buttonText: "Check price on Amazon",
  },
  {
    name: "Sensor-triggered shutoff valve kit (water heater / washing machine)",
    badge: "Best Budget, No Main-Line Cut",
    category: "Sensor-triggered point shutoff",
    bestFor: "Protecting the two highest-risk appliances — water heater and washing machine — without touching the main supply.",
    whyItMadeTheList: "These kits put a motorized valve on the supply to a single appliance and a puddle sensor on the floor beneath it. Water on the floor closes the valve. It doesn't protect the whole house, but water heaters and washer hoses account for a large share of residential water claims, and this installs in 30 minutes with no plumber.",
    keyBuyingNotes: "Buy the kit matched to the connection: 3/4\" for water heaters, washing-machine hose fittings for the washer. Battery or plug-in — plug-in with battery backup is more reliable. Test the sensor after install.",
    avoidIf: "You want whole-house coverage — this only protects what it's attached to.",
    typicalUse: "Water heater and washer, permanent.",
    skillLevel: "Beginner to intermediate — threaded fittings, no cutting.",
    riskLevel: "Low.",
    verdict: "Targeted, cheap, and DIY. The right first step if a full smart valve isn't in the budget.",
    affiliateUrl: "https://www.amazon.com/dp/B00HYHXBE4?tag=fixitreal-20",
    buttonText: "Check price on Amazon",
  },
  {
    name: "Wi-Fi leak sensors (3-pack, for use with any smart valve)",
    badge: "Add-On for Any System",
    category: "Wi-Fi puddle sensor",
    bestFor: "Placing detection at every leak point — under sinks, behind the toilet, by the sump — to trigger a smart valve or just alert your phone.",
    whyItMadeTheList: "Flow-sensing valves catch big leaks fast; puddle sensors catch small ones where they start. Most smart valves accept third-party or brand-matched sensors and will shut off when any sensor gets wet. Even without a valve, a $20 sensor that texts you when the water heater pan has water in it is one of the cheapest forms of insurance in the house.",
    keyBuyingNotes: "Place under every sink, behind toilets, in the water heater pan, next to the washer, and at the sump. Check battery annually. Match the brand to your valve if you want automatic shutoff.",
    avoidIf: "You already have a full sensor set — most smart valve kits include a few.",
    typicalUse: "Every leak-prone location.",
    skillLevel: "Beginner.",
    riskLevel: "Low.",
    verdict: "Cheap detection at the source. Pairs with any of the valves above.",
    affiliateUrl: "https://www.amazon.com/dp/B0BDF94TMV?tag=fixitreal-20",
    buttonText: "Check price on Amazon",
  },
];

const path = "/tools/best-automatic-water-shutoff-valves";
const pageTitle = "Best automatic water shut-off valves 2026: what works";
const pageDescription = "A smart shutoff closes the main when it senses a burst pipe, even with nobody home. Whole-house valves and single-appliance kits compared, and who needs which.";
const publishedAt = "2026-09-12";
const updatedAt = "2026-12-21";

export const metadata = buildMetadata({ title: pageTitle, description: pageDescription, path, type: "article", publishedAt, updatedAt, authorName: kenHoven.name, section: "Buying guide" });

const faqs = [
  { question: "Do automatic shutoff valves really work?", answer: "Yes. Flow-sensing valves close within seconds to a minute of detecting continuous abnormal flow; sensor-triggered kits close the moment the puddle sensor gets wet. The failure modes are power and Wi-Fi outages — which is why models with battery backup and local (non-cloud) shutoff logic are worth the premium." },
  { question: "Will my insurance company give me a discount?", answer: "Some do, and some offer rebates on specific devices. The amount varies by company and state. Call and ask before buying; the answer often decides which brand to get. Keep the installation receipt." },
  { question: "Can I install a smart shutoff valve myself?", answer: "The sensor-triggered appliance kits, yes. The inline main-supply valves (Flo, Phyn) require cutting the main and sweating or push-fitting new connections — most homeowners should hire a plumber for that hour of work. Expect $200–$500 for the install." },
];

const breadcrumbItems = [{ name: "Home", href: "/" }, { name: "Tools", href: "/tools" }, { name: pageTitle, href: path }];

export default function BestAutomaticShutoffPage() {
  return (
    <>
      <Section padding="md" size="md"><Breadcrumb items={breadcrumbItems} /></Section>
      <Section padding="sm" size="md">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">Buying guide</p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl text-navy-900 leading-tight">{pageTitle}</h1>
        <p className="mt-4 text-sm text-ink-600 flex flex-wrap gap-x-4 gap-y-1">
          <span>By <Link href={kenHoven.url} className="no-underline hover:text-navy-900">{kenHoven.name}</Link></span>
          <span>Updated December 2026</span><span>5 min read</span>
        </p>
        <div className="mt-6 space-y-4 text-ink-800 leading-relaxed">
          <p>An automatic water shut-off valve closes the water when it senses a leak, even when nobody is home. A whole-house model goes on the main line and watches for unusual flow. A smaller kit protects one appliance, such as a water heater. Some insurers give a discount for an installed system, so ask yours before you buy.</p>
          <p>Below: the two categories that work — flow-sensing smart valves and sensor-triggered shutoffs — and how to pick between them.</p>
          <h2 className="font-serif text-2xl text-navy-900">Which type of automatic water shut-off valve do you need?</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border border-ink-200">
              <thead className="bg-ink-50"><tr><th className="p-3">Type</th><th className="p-3">What it protects</th><th className="p-3">What closes it</th><th className="p-3">Install</th></tr></thead>
              <tbody className="divide-y divide-ink-200">
                <tr><td className="p-3 font-medium">Whole-house smart valve</td><td className="p-3">Every pipe after the valve</td><td className="p-3">Unusual flow or pressure on the main line</td><td className="p-3">Plumber: the main is cut</td></tr>
                <tr><td className="p-3 font-medium">Single-appliance kit</td><td className="p-3">One water heater or washer</td><td className="p-3">Water reaching a floor sensor</td><td className="p-3">Usually DIY: threaded fittings</td></tr>
                <tr><td className="p-3 font-medium">Leak sensors alone</td><td className="p-3">Nothing: they alert you</td><td className="p-3">They do not close a valve unless paired with one</td><td className="p-3">DIY: set on the floor</td></tr>
              </tbody>
            </table>
          </div>
          <p>If the house sits empty for days at a time, choose the whole-house valve. If your worry is an old water heater or washer hose, start with the kit.</p>
        </div>
        <RecommendedProductsSection heading="Our picks" intro={<p>For a whole-house solution, a flow-sensing smart valve (Moen Flo, Phyn) is the most complete option. For a lower-cost targeted approach, a sensor-triggered shutoff covers the water heater and washer without cutting into the main.</p>} products={products} evidence={{ basis: "editorial-research", lastChecked: updatedAt, sources: ["Manufacturer specifications and instruction sheets", "Manufacturer flow-rate and valve-actuation specifications", "Verified owner reports on retailer and manufacturer sites", "The author's own repair experience"] }} />
        <BuyingGuideSections
          whoShouldBuy={["Anyone who travels, owns a second home, or leaves the house empty for stretches \u2014 this is when unattended leaks do the most damage.", "Homeowners with finished basements, hardwood floors, or anything expensive below plumbing.", "Anyone whose insurer offers a smart-shutoff discount \u2014 ask; some do.", "Homes with aging copper or a history of pinhole leaks."]}
          whoShouldSkip={["Renters \u2014 talk to the landlord; the sensor-only option still works for alerts.", "Homes with a well and pressure tank \u2014 some flow-sensing valves need tuning for well systems; confirm compatibility."]}
          commonMistakes={["Buying a flow-sensing valve and not connecting it to Wi-Fi or an app \u2014 the shutoff still works, but you lose the alerts and the pinhole detection.", "Skipping the insurer call \u2014 ask about a discount before you buy, because it can depend on the brand.", "Installing the sensor kit and never testing the sensor.", "Relying on sensors alone in an empty house \u2014 a sensor tells you about the leak; only a valve stops it."]}
          safety={<>Cutting into the main supply line is plumber work in most homes — a mistake there floods the house you were trying to protect. The sensor-triggered kits and Wi-Fi sensors are fully DIY. Whichever system you install, know where the manual main shutoff is and test it twice a year; the smart valve is a backup to that valve, not a replacement for knowing how to use it. See the <Link href="/emergency-repairs/pipe-burst-first-10-minutes">burst pipe guide</Link> for the manual sequence.</>}
        />
        <div className="mt-12">
          <h2 className="font-serif text-2xl text-navy-900">FAQ</h2>
          <dl className="mt-4 divide-y divide-ink-200 border-y border-ink-200">
            {faqs.map((f) => (<div key={f.question} className="py-5"><dt className="font-medium text-navy-900">{f.question}</dt><dd className="mt-2 text-ink-700 leading-relaxed">{f.answer}</dd></div>))}
          </dl>
        </div>
        <div className="mt-12">
          <h2 className="font-serif text-2xl text-navy-900">Related reading</h2>
          <ul className="mt-4 space-y-2 text-ink-700">
            <li>→ <Link href="/tools/best-water-leak-detectors" className="no-underline text-navy-700 hover:text-navy-900">Best water leak detectors</Link></li>
            <li>→ <Link href="/advice/smart-water-leak-detectors" className="no-underline text-navy-700 hover:text-navy-900">Are smart water leak detectors worth it?</Link></li>
            <li>→ <Link href="/emergency-repairs/pipe-burst-first-10-minutes" className="no-underline text-navy-700 hover:text-navy-900">Pipe burst: the first 10 minutes</Link></li>
            <li>→ <Link href="/advice/how-to-keep-pipes-from-freezing" className="no-underline text-navy-700 hover:text-navy-900">How to keep pipes from freezing</Link></li>
          </ul>
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript([articleSchema({ headline: pageTitle, description: pageDescription, url: path, datePublished: publishedAt, dateModified: updatedAt, authorUrl: kenHoven.url, authorName: kenHoven.name, articleSection: "Buying guide",   image: "/opengraph-image", }), faqSchema(faqs), itemListSchema({ name: pageTitle, description: pageDescription, url: path, items: products.map((p) => ({ name: p.name, url: `${path}#${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` })) })])} />
      </Section>
    </>
  );
}
