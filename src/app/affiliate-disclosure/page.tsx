import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import Link from "next/link";
import { buildMetadata } from "@/lib/metadata";
import { adsConfig } from "@/lib/ads";
import { networxConfig, networxCallsEnabled } from "@/lib/networx";

/** Keeps the advertising wording truthful either way; see src/lib/ads.ts. */
const adsLive = adsConfig.adsEnabled;
/** Same for the Networx quote form; see src/lib/networx.ts. */
const quoteFormLive = networxConfig.formEnabled;

export const metadata = buildMetadata({
  title: "Affiliate disclosure",
  description:
    "How FixItReal makes money (Amazon affiliate links, a sister site), what we're evaluating (display ads, contractor referrals), and what we will never accept.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <>
      <Section padding="md" size="lg">
        <Breadcrumb
          items={[
            { name: "Home", href: "/" },
            { name: "Affiliate disclosure", href: "/affiliate-disclosure" },
          ]}
        />
      </Section>

      <Section padding="sm" size="sm">
        <h1 className="font-serif text-4xl text-navy-900">Affiliate disclosure</h1>
        <p className="mt-2 text-sm text-ink-500">Last updated: November 2026</p>

        <div className="mt-8 space-y-5 text-ink-800 leading-relaxed">
          <p>
            FixItReal is a small, independent site. Today it earns money
            through affiliate links (mostly Amazon) and from a sister site that
            sells printable forms.{" "}
            {quoteFormLive
              ? "It also earns a referral fee when you request contractor quotes through our partner Networx."
              : "We are adding two more sources — contractor referrals and display advertising — and we would rather tell you about them before they exist than after."}{" "}
            This page says, in plain English, how we make money and what we
            refuse to do.
          </p>

          <h2 className="font-serif text-2xl text-navy-900 mt-8">How we earn</h2>
          <ul className="list-disc pl-6 space-y-3">
            <li>
              <strong>Contractor referrals{quoteFormLive ? " (active)" : " (being set up, not yet live)"}.</strong>{" "}
              {quoteFormLive ? (
                <>
                  Our{" "}
                  <Link
                    href="/get-quotes"
                    className="text-navy-700 hover:text-navy-900 underline decoration-amber-500"
                  >
                    request-quotes form
                  </Link>{" "}
                  is operated by Networx, a contractor lead service.
                  Contractors in the Networx network pay Networx for your
                  request, and FixItReal earns a referral fee from Networx
                  when you submit it — not from the contractor you ultimately
                  hire.
                  {networxCallsEnabled() && (
                    <>
                      {" "}
                      The same applies to the phone number shown with the
                      form: it reaches Networx, a referral service, not a
                      contractor, and FixItReal earns a referral fee from
                      Networx for those calls.
                    </>
                  )}
                </>
              ) : (
                <>
                  We are setting up a quote-request form operated by Networx,
                  a contractor lead service. When it is live, contractors in
                  the Networx network will pay Networx for your request, and
                  FixItReal will earn a referral fee from Networx when you
                  submit it — not from the contractor you ultimately hire.
                </>
              )}{" "}
              <strong>We do not recommend any contractor simply because they
              came through a partner network.</strong> Networx does the
              matching; we do not see or choose the contractors, and you
              should verify license, insurance, and references yourself. If a
              partner does not meet our standards for lead quality,
              contractor vetting, or homeowner experience, we remove them.
              The form is shown only where the reader has already decided the
              job needs a contractor (on hire-a-pro pages, or on the homepage
              after you choose a job and ask for it), never beside safety
              instructions, and the fee never changes what we write.
            </li>
            <li>
              <strong>Affiliate links (active).</strong> Some articles and
              buying guides link to products — typically parts and tools —
              through affiliate programs, mostly Amazon Associates. If you buy
              through one of those links, we earn a small commission at no
              extra cost to you. Articles that contain affiliate links say so
              near the top.
            </li>
            <li>
              <strong>Our sister site (active).</strong> Some pages point to
              printable contractor-quote and inspection forms sold by
              PrintReadyForms, which is run by the same owner. Those links are
              labelled as a sister-site resource wherever they appear.
            </li>
            <li>
              <strong>Display advertising{adsLive ? " (active)" : " (planned, not yet running)"}.</strong>{" "}
              {adsLive ? (
                <>
                  Some article pages show display ads served by Google AdSense.
                  There are no ads on the homepage, on our calculators and
                  tools, or on policy pages like this one, and no more than two
                  ad placements on any article.
                </>
              ) : (
                <>
                  We intend to run a small number of display ads through Google
                  AdSense on article pages — never on the homepage, our
                  calculators and tools, or policy pages like this one, and no
                  more than two placements per article. There are no ads on the
                  site today; this page and our{" "}
                  <Link
                    href="/privacy"
                    className="text-navy-700 hover:text-navy-900 underline decoration-amber-500"
                  >
                    privacy policy
                  </Link>{" "}
                  will be updated when that changes.
                </>
              )}{" "}
              Advertisers never see our content before it&apos;s published and
              have no say in what we write. Ads are labelled as advertisements
              and are not editorial recommendations.
            </li>
          </ul>

          <h2 className="font-serif text-2xl text-navy-900 mt-8">What we won&apos;t take money from</h2>
          <ul className="list-disc pl-6 space-y-3">
            <li>
              <strong>Home warranty companies.</strong> Every major one has a
              terrible consumer reputation. Taking their affiliate payouts
              would fundamentally compromise this site&apos;s consumer-advocacy
              mission.
            </li>
            <li>
              <strong>Predatory lead-gen aggregators.</strong> Some lead-gen
              partners have well-documented complaints from contractors about
              lead quality and pricing. We only test partners that meet our
              minimum standards, and we remove any that don&apos;t hold up.
              <em>
                Being matched through a partner network is never on its own a
                recommendation — homeowners still need to vet each contractor
                directly.
              </em>
            </li>
            <li>
              <strong>Paid editorial.</strong> We don&apos;t sell article
              placements, positive reviews, or inclusion in buyer&apos;s guides.
              &ldquo;Sponsored content&rdquo; and &ldquo;paid placement&rdquo;
              will never appear on FixItReal disguised as editorial.
            </li>
          </ul>

          <h2 className="font-serif text-2xl text-navy-900 mt-8">How we handle affiliate decisions</h2>
          <p>
            Monetization decisions never override editorial ones. If a product
            we&apos;d recommend has a better affiliate commission on one retailer
            than another, we link to the retailer the reader should actually
            buy from — even when it pays us less. If a product we like
            doesn&apos;t have an affiliate program, we link to it anyway with
            no commission.
          </p>
          <p>
            When an article contains affiliate links, you&apos;ll see a short
            disclosure near the top. You&apos;ll also see it every time there&apos;s
            a lead-gen form on the page.
          </p>

          <h2 className="font-serif text-2xl text-navy-900 mt-8">The FTC part</h2>
          <p>
            In compliance with FTC endorsement guidelines, this site discloses
            its material connections to any product or service mentioned.
            FixItReal is a participant in the Amazon Associates program, an
            affiliate advertising program designed to provide a means for sites
            to earn fees by linking to Amazon.com and affiliated sites.
          </p>
          <p>
            Additional affiliate and partnership relationships will be disclosed
            per-article and updated on this page as they&apos;re added.
          </p>
        </div>
      </Section>
    </>
  );
}
