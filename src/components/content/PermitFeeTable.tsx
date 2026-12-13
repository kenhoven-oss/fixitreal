import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { isPermitFeeDownloadGuide, permitFeeDownload, permitFeeRows } from "@/lib/permit-fee-rows";

/**
 * Published permit fees for one cost guide, across every researched metro.
 *
 * Every fee string is the permitting authority's own wording from
 * research/local (via local-detail.generated.ts) — never estimated or
 * normalized — with the date printed on that fee schedule and a link to the
 * document it came from. Cities whose authority does not publish a figure for
 * this job are left out rather than shown with a guess.
 *
 * With `download`, a CSV of the same rows (src/lib/permit-fee-rows.ts, the
 * one source for both) is linked above the table with a "cite this" line
 * carrying the page's date (ticket F-06, 2026-12-13). Only guides listed in
 * PERMIT_FEE_DOWNLOADS have a CSV route.
 */
export function PermitFeeTable({ guide, download = false }: { guide: string; download?: boolean }) {
  const { rows, checkedLabel } = permitFeeRows(guide);

  if (rows.length === 0) return null;

  const dl = download && isPermitFeeDownloadGuide(guide) ? permitFeeDownload(guide) : null;

  return (
    <div className="not-prose my-6">
      <p className="text-sm text-ink-700">
        {`${rows.length} cities, each fee copied from the city's own published schedule. Checked ${checkedLabel}.`}
      </p>
      {dl && (
        <div className="mt-2 text-sm text-ink-700">
          <p>
            <a
              href={dl.csvPath}
              download
              className="font-semibold text-navy-800 underline decoration-amber-500 decoration-[1.5px] underline-offset-[3px] hover:decoration-navy-700"
            >
              Download this table (CSV)
            </a>
          </p>
          <p className="mt-1 text-xs text-ink-600">Cite this: {dl.citation}</p>
        </div>
      )}
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-ink-300 text-left">
              <th className="py-2 pr-4 font-semibold text-navy-900">City</th>
              <th className="py-2 pr-4 font-semibold text-navy-900">Published permit fee</th>
              <th className="py-2 pr-4 font-semibold text-navy-900">Schedule dated</th>
              <th className="py-2 font-semibold text-navy-900">Source</th>
            </tr>
          </thead>
          <tbody className="text-ink-700">
            {rows.map(({ citySlug, row }) => (
              <tr key={citySlug} className="border-b border-ink-200 align-top">
                <td className="py-2 pr-4 whitespace-nowrap">
                  <Link
                    href={`/costs/${guide}/metro/${citySlug}`}
                    className="underline decoration-amber-500 decoration-[1.5px] underline-offset-[3px] hover:decoration-navy-700"
                  >
                    {row.city}
                  </Link>
                </td>
                <td className="py-2 pr-4 leading-relaxed">{row.fee}</td>
                <td className="py-2 pr-4">{row.scheduleDated}</td>
                <td className="py-2">
                  <ExternalLink href={row.sourceUrl}>{row.authority}</ExternalLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
