import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";
import { networxConfig } from "@/lib/networx";
import { QuoteCtaLink } from "@/components/marketing/QuoteCtaLink";
import { MobileNav } from "@/components/layout/MobileNav";

export function Header() {
  return (
    <header className="border-b border-ink-200 bg-white sticky top-0 z-40">
      <div className="mx-auto max-w-6xl px-6 max-[389px]:px-4 py-3 flex items-center justify-between gap-4 max-[389px]:gap-2 lg:gap-6">
        <Link
          href="/"
          className="flex items-center gap-3 shrink-0 no-underline"
        >
          {/*
            `sizes` is required here even though the logo is a fixed size.
            Without it, next/image builds the srcset from the `width` prop
            (964) and offers 1x/2x candidates — so every retina visitor was
            downloading the 2048px variant of a logo that renders at ~235px,
            on every page, as a `priority` (render-blocking) LCP candidate.
            Declaring the real display width lets next/image serve a ~256px
            file instead. The image carries the accessible name (alt) so
            the link needs no aria-label; one announcement, and image
            search gets a real label.
          */}
          <Image
            src="/FIXitREALlogo.png"
            alt={`${site.name} — honest home repair advice`}
            width={964}
            height={329}
            sizes="(min-width: 1280px) 235px, (min-width: 768px) 188px, 165px"
            priority
            className="h-12 w-auto max-[389px]:h-10 md:h-16 xl:h-20"
          />
        </Link>
        {/* Below lg: Get Quotes stays visible beside a Menu button. */}
        <div className="flex items-center gap-2 lg:hidden">
          {networxConfig.formEnabled && (
            <QuoteCtaLink
              placement="header-mobile"
              className="inline-flex h-11 items-center whitespace-nowrap rounded-md bg-amber-500 px-3 max-[389px]:px-2.5 text-sm font-semibold text-navy-900 no-underline hover:bg-amber-400 transition-colors"
            >
              Get Quotes
            </QuoteCtaLink>
          )}
          <MobileNav items={site.nav} />
        </div>
        <nav aria-label="Main" className="hidden lg:flex items-center whitespace-nowrap gap-x-4 text-[13px] font-semibold text-navy-900 xl:gap-x-5 xl:text-sm">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="no-underline hover:text-amber-700 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          {networxConfig.formEnabled && (
            <QuoteCtaLink
              placement="header"
              className="rounded-md bg-amber-500 px-2.5 py-1 font-semibold text-navy-900 no-underline hover:bg-amber-400 transition-colors"
            >
              Get Quotes
            </QuoteCtaLink>
          )}
          <Link
            href="/search"
            aria-label="Search FixItReal"
            className="no-underline flex items-center gap-1.5 text-ink-700 hover:text-amber-700 transition-colors"
            title="Search"
          >
            <svg
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <span className="sr-only xl:not-sr-only">Search</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
