type FreeFormCTAProps = {
  title: string;
  description: string;
  /** Path of the first form, e.g. "/downloads/scope-of-work-sheet.pdf". */
  href: string;
  linkText: string;
  /** Optional second form. Both props are needed for the link to show. */
  secondHref?: string;
  secondLinkText?: string;
};

/**
 * CTA for the free homeowner PDFs in public/downloads/ (built by
 * scripts/build-homeowner-forms.py). Modelled on ChecklistCTA, but the links
 * are separate anchors because a block can offer two forms.
 *
 * The files are downloads, not pages, so these are plain anchors with
 * `download` rather than next/link. Props are flat strings because MDX in
 * this project does not evaluate array or object expressions.
 *
 * Usage:
 *   <FreeFormCTA
 *     title="Use a written scope, not a handshake."
 *     description="Fill it in once and give a copy to every bidder."
 *     href="/downloads/scope-of-work-sheet.pdf"
 *     linkText="Download the scope-of-work sheet (PDF)"
 *   />
 */
export function FreeFormCTA({
  title,
  description,
  href,
  linkText,
  secondHref,
  secondLinkText,
}: FreeFormCTAProps) {
  const linkClass =
    "text-sm font-semibold text-navy-700 underline decoration-amber-500 underline-offset-4 hover:text-navy-900";

  return (
    <div className="my-8 rounded-lg border border-ink-200 bg-ink-50 px-5 py-5">
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">
        Free homeowner form
      </p>
      <p className="mt-2 font-serif text-xl text-navy-900 leading-tight">{title}</p>
      <p className="mt-2 text-sm text-ink-700 leading-relaxed">{description}</p>
      <div className="mt-3 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
        <a href={href} download className={linkClass}>
          {linkText}
        </a>
        {secondHref && secondLinkText && (
          <a href={secondHref} download className={linkClass}>
            {secondLinkText}
          </a>
        )}
      </div>
    </div>
  );
}
