/**
 * CSV form of the published permit-fee table (FixItReal ticket F-06).
 *
 * Pure: no Next.js or "@/" imports, so the unit tests can load it directly.
 * The rows themselves come from permitFeeRows() in src/lib/permit-fee-rows.ts,
 * the same function PermitFeeTable renders from, so the file and the page
 * can never disagree.
 */

/** One table row, as plain strings, exactly as the page prints them. */
export type PermitFeeRow = {
  /** "Austin, TX" */
  city: string;
  /** The authority's own fee wording. */
  fee: string;
  /** The date printed on the fee schedule, or the "Not dated…" note the page shows. */
  scheduleDated: string;
  /** Name of the permitting authority (the link text in the Source column). */
  authority: string;
  /** The fee schedule the fee was copied from (the Source link). */
  sourceUrl: string;
};

/** Downloadable permit tables: which cost guide, which page shows it, where the CSV lives. */
export const PERMIT_FEE_DOWNLOADS = {
  "water-heater-replacement": {
    pillar: "costs",
    slug: "water-heater-permit-cost-by-city",
    csvPath: "/downloads/water-heater-permit-fees.csv",
  },
} as const;

export type PermitFeeDownloadGuide = keyof typeof PERMIT_FEE_DOWNLOADS;

export const PERMIT_FEE_CSV_HEADER = [
  "City",
  "Published permit fee",
  "Schedule dated",
  "Permitting authority",
  "Source URL",
] as const;

/** RFC 4180 field: quoted when it holds a comma, quote, or line break. */
export function csvField(value: string): string {
  return /[",\r\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
}

/** Header plus one line per row, CRLF line ends, trailing CRLF. */
export function permitFeesToCsv(rows: readonly PermitFeeRow[]): string {
  const lines = [
    PERMIT_FEE_CSV_HEADER.map(csvField).join(","),
    ...rows.map((r) => [r.city, r.fee, r.scheduleDated, r.authority, r.sourceUrl].map(csvField).join(",")),
  ];
  return lines.join("\r\n") + "\r\n";
}

/** "December 1, 2026" from "2026-12-01", in UTC so the build machine's time zone cannot shift the day. */
export function formatIsoDateLong(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** The "cite this" sentence shown with the download link. */
export function permitFeeCitation(input: { siteName: string; title: string; date: string; url: string }): string {
  return `${input.siteName}, "${input.title}," updated ${formatIsoDateLong(input.date)}, ${input.url}`;
}
