/**
 * True when raw article MDX carries an affiliate link: an amzn.to short link,
 * a tagged Amazon URL, a <ProductPicks> block or a <PartsSearchLinks> block
 * (whose links are tagged Amazon searches built in code).
 *
 * No imports, so it runs under `node --experimental-strip-types` in tests.
 */
export function hasAffiliateContent(content: string): boolean {
  return /amzn\.to\/|amazon\.[a-z.]+\/[^\s")']*[?&]tag=|<ProductPicks\b|<PartsSearchLinks\b/.test(content);
}
