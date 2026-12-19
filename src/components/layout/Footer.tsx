import Link from "next/link";
import { QuoteCtaLink } from "@/components/marketing/QuoteCtaLink";
import Image from "next/image";
import { site } from "@/content/site";
import { networxConfig } from "@/lib/networx";

const trustLinks = [
  { href: "/about", label: "About" },
  { href: "/about/editorial-standards", label: "Editorial standards" },
  { href: "/about/methodology", label: "Methodology" },
  { href: "/about/contact", label: "Contact" },
  { href: "/affiliate-disclosure", label: "Affiliate disclosure" },
  { href: "/corrections", label: "Corrections" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/privacy", label: "Privacy" },
  { href: "/privacy#your-choices", label: "Do not sell or share my info" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink-200 bg-ink-50 mt-20">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block no-underline">
              {/* See Header.tsx: `sizes` keeps next/image from serving the
                  2048px variant for a logo that renders at ~282px. */}
              <Image
                src="/FIXitREALlogo.png"
                alt={`${site.name} logo`}
                width={964}
                height={329}
                sizes="(min-width: 768px) 282px, 188px"
                className="h-16 w-auto md:h-24"
              />
            </Link>
            <p className="mt-4 text-sm text-ink-600 max-w-sm">{site.tagline}</p>
            <p className="mt-3 text-xs text-ink-500 max-w-sm">{site.description}</p>
            {site.social.facebook && (
              <p className="mt-4 text-sm">
                <a
                  href={site.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex items-center gap-2 no-underline text-ink-700 hover:text-navy-900"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z" />
                  </svg>
                  Follow Fix It Real on Facebook
                </a>
              </p>
            )}
            {site.social.linkedin && (
              <p className="mt-2 text-sm">
                <a
                  href={site.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex items-center gap-2 no-underline text-ink-700 hover:text-navy-900"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                  </svg>
                  Follow Fix It Real on LinkedIn
                </a>
              </p>
            )}
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-700">Browse</p>
            <ul className="mt-3 space-y-2 text-sm">
              {site.pillars.map((p) => (
                <li key={p.slug}>
                  <Link href={p.href} className="no-underline text-ink-700 hover:text-navy-900">
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/tools" className="no-underline text-ink-700 hover:text-navy-900">
                  Tools
                </Link>
              </li>
              <li>
                <Link href="/outdoor-power" className="no-underline text-ink-700 hover:text-navy-900">
                  Outdoor power equipment
                </Link>
              </li>
              {networxConfig.formEnabled && (
                <li>
                  <QuoteCtaLink placement="footer" className="no-underline text-ink-700 hover:text-navy-900">
                    Request contractor quotes
                  </QuoteCtaLink>
                </li>
              )}
              <li>
                <Link href="/glossary" className="no-underline text-ink-700 hover:text-navy-900">
                  Glossary
                </Link>
              </li>
              <li>
                <Link href="/reports/2026-state-repair-cost-index" className="no-underline text-ink-700 hover:text-navy-900">
                  State repair cost index
                </Link>
              </li>
              <li>
                <Link href="/resources/sample-home-inspection-report" className="no-underline text-ink-700 hover:text-navy-900">
                  Sample inspection report
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-ink-700">Trust</p>
            <ul className="mt-3 space-y-2 text-sm">
              {trustLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="no-underline text-ink-700 hover:text-navy-900">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-ink-200 flex flex-col sm:flex-row justify-between gap-3 text-xs text-ink-500">
          <span>&copy; {year} {site.name}. All rights reserved.</span>
          <span>{site.domain}</span>
        </div>
      </div>
    </footer>
  );
}
