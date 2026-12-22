/** Material update date of the report, independent of modeled state prices. */
export const TRADE_WAGE_REPORT_UPDATED = "2026-12-21";

/** Wage comparison index: published local median relative to U.S. median. */
export function wageIndex(median: number, nationalMedian: number): number {
  return Math.round((median / nationalMedian) * 100);
}
