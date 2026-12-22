import { networxConfig } from "@/lib/networx";
import { QuoteCtaLink } from "@/components/marketing/QuoteCtaLink";

type PriceBoxQuoteCtaProps = {
  /** "#quote-form" when the article embeds the form, otherwise "/get-quotes". */
  href: string;
};

/**
 * Single quote button directly under the first price box of a /costs/*
 * article. ArticlePage injects it (insertPriceBoxCtaTag) and decides which
 * pages qualify. Renders nothing while the Networx form is off. The referral
 * disclosure sits beside the form the button leads to.
 */
export function PriceBoxQuoteCta({ href }: PriceBoxQuoteCtaProps) {
  if (!networxConfig.formEnabled) return null;

  return (
    <div className="my-6">
      <QuoteCtaLink
        placement="price-box"
        href={href}
        className="inline-flex min-h-11 items-center rounded-md bg-amber-500 px-6 py-3 text-base font-bold text-navy-900! no-underline! shadow hover:bg-amber-400 transition-colors"
      >
        Get 3 free quotes
      </QuoteCtaLink>
    </div>
  );
}
