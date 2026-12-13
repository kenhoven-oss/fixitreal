import { readFileSync } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { CITIES, getLocalDetail } from "@/content/city-cost-data";
import { site } from "@/content/site";
import { env } from "@/lib/env";
import {
  PERMIT_FEE_DOWNLOADS,
  permitFeeCitation,
  type PermitFeeDownloadGuide,
  type PermitFeeRow,
} from "@/lib/permit-fee-csv";

const fmtMonth = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

/**
 * Rows of the published permit-fee table for one cost guide, across every
 * researched metro, sorted by city name. The single source for both
 * PermitFeeTable (the page) and the CSV download, so the two always match.
 *
 * Every fee string is the permitting authority's own wording from
 * research/local (via local-detail.generated.ts), never estimated or
 * normalized. Cities whose authority does not publish a figure for this job
 * are left out rather than shown with a guess.
 */
export function permitFeeRows(guide: string) {
  const rows = CITIES.flatMap((city) => {
    const detail = getLocalDetail(city.slug);
    const fact = detail?.byGuide[guide];
    if (!detail || !fact?.fee) return [];
    const row: PermitFeeRow = {
      city: `${city.name}, ${city.stateAbbr}`,
      fee: fact.fee,
      scheduleDated: fact.feeAsOf ?? `Not dated by the city; checked ${fmtMonth(detail.verifiedOn)}`,
      authority: detail.authority.name,
      sourceUrl: fact.sourceUrl,
    };
    return [{ citySlug: city.slug, verifiedOn: detail.verifiedOn, sortName: city.name, row }];
  }).sort((a, b) => a.sortName.localeCompare(b.sortName));

  const checked = rows.map((r) => r.verifiedOn).sort();
  const checkedLabel =
    checked.length === 0
      ? ""
      : fmtMonth(checked[0]) === fmtMonth(checked[checked.length - 1])
        ? fmtMonth(checked[0])
        : `${fmtMonth(checked[0])} to ${fmtMonth(checked[checked.length - 1])}`;

  return { rows, checkedLabel };
}

export function isPermitFeeDownloadGuide(guide: string): guide is PermitFeeDownloadGuide {
  return Object.prototype.hasOwnProperty.call(PERMIT_FEE_DOWNLOADS, guide);
}

/**
 * Where the CSV lives and the "cite this" line for the page that carries the
 * table. Title and date come from that article's own frontmatter (updatedAt,
 * else publishedAt), read at build time, so the citation follows the page.
 */
export function permitFeeDownload(guide: PermitFeeDownloadGuide) {
  const d = PERMIT_FEE_DOWNLOADS[guide];
  const file = path.join(process.cwd(), "src/content/articles", d.pillar, `${d.slug}.mdx`);
  const { data } = matter(readFileSync(file, "utf8"));
  const date = String(data.updatedAt ?? data.publishedAt);
  const pagePath = `/${d.pillar}/${d.slug}`;
  const pageUrl = new URL(pagePath, env.siteUrl).toString();
  return {
    csvPath: d.csvPath,
    pagePath,
    pageUrl,
    date,
    citation: permitFeeCitation({ siteName: site.name, title: String(data.title), date, url: pageUrl }),
  };
}
