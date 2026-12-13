import { permitFeesToCsv } from "@/lib/permit-fee-csv";
import { permitFeeDownload, permitFeeRows } from "@/lib/permit-fee-rows";

/**
 * /downloads/water-heater-permit-fees.csv — the permit-fee table on
 * /costs/water-heater-permit-cost-by-city as a CSV (ticket F-06).
 *
 * Built from permitFeeRows(), the same function the page's table renders
 * from, so the file's rows equal the page's rows. Served noindex (the page
 * is the thing to rank; the file is for people citing it) with a canonical
 * Link header pointing at the page. Not listed in the sitemap.
 */
export const dynamic = "force-static";

const GUIDE = "water-heater-replacement";

export function GET() {
  const { rows } = permitFeeRows(GUIDE);
  const dl = permitFeeDownload(GUIDE);
  const body = permitFeesToCsv(rows.map((r) => r.row));
  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `inline; filename="fixitreal-water-heater-permit-fees-${dl.date}.csv"`,
      "X-Robots-Tag": "noindex",
      Link: `<${dl.pageUrl}>; rel="canonical"`,
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
