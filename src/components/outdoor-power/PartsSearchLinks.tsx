import Link from "next/link";
import { AffiliateAnchor } from "@/components/ui/AffiliateAnchor";
import { PartsBlockViewBeacon } from "@/components/analytics/PartsBlockViewBeacon";
import {
  PARTS,
  PART_GROUPS,
  partSearchUrl,
  type PartEquipment,
  type PartId,
} from "@/content/outdoor-power-parts";

type Props = {
  /** Named group in src/content/outdoor-power-parts.ts. This is how MDX uses the component. */
  group?: string;
  /** Or list part ids directly (server pages). */
  parts?: PartId[];
  /** Scopes each search to one kind of equipment. Omit on the hub. */
  equipment?: PartEquipment;
  title?: string;
  /** Show the longer intro. Used on the hub and the tool page, not inside articles. */
  intro?: boolean;
  /** Hide the per-part "Based on" source lines. The hub does, because the guides that explain each part carry them. */
  showSources?: boolean;
  /**
   * Same as showSources={false}, as a plain attribute. MDX articles must use this one: the article renderer
   * blocks JavaScript expressions in props, so showSources={false} is ignored there and the sources stay on.
   */
  hideSources?: boolean;
};

/**
 * Replacement-part search links with a compatibility warning before every link.
 *
 * DESIGN CONSTRAINTS (deliberate)
 * -------------------------------
 * - The warning comes first and the link second. The link is a search, so
 *   the visitor is told to add their brand and model, and to match the part
 *   against the manufacturer's parts list for their model.
 * - No part numbers, prices, ratings, images or "fits" claims. See
 *   src/content/outdoor-power-parts.ts for the rules the tests enforce.
 * - Quiet styling, like ProductPicks: a bordered box, not an advertisement.
 * - Disclosure sits beside the links it covers.
 */
export function PartsSearchLinks({ group, parts, equipment, title, intro = false, showSources: showSourcesProp = true, hideSources = false }: Props) {
  const showSources = showSourcesProp && !hideSources;
  const g = group ? PART_GROUPS[group] : undefined;
  if (group && !g) {
    throw new Error(`<PartsSearchLinks group="${group}"> has no entry in src/content/outdoor-power-parts.ts`);
  }
  const ids = parts ?? g?.parts ?? [];
  const eq = equipment ?? g?.equipment;
  const heading = title ?? g?.title ?? "Replacement parts";
  const list = ids.map((id) => PARTS[id]).filter(Boolean);
  if (list.length === 0) return null;

  return (
    <aside role="note" aria-label={heading} className="my-8 rounded-lg border border-ink-200 bg-ink-50/70 p-5">
      <PartsBlockViewBeacon group={group ?? (ids.join(",") || "custom")} />
      <p className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">{heading}</p>
      {intro && (
        <p className="mt-2 text-sm leading-relaxed text-ink-700">
          Diagnose first, then buy. These are searches, not recommendations of a specific part, because we cannot know
          your exact model. Find your model and engine number, then confirm any part against the manufacturer&apos;s
          parts list for that model before you buy.
        </p>
      )}
      <ul className="mt-3 space-y-5">
        {list.map((p) => (
          <li key={p.id} className="text-sm">
            <p className="font-semibold text-navy-900">
              {p.name}
              {p.safetyCritical && (
                <span className="ml-2 rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-800 ring-1 ring-red-200">
                  Safety-critical
                </span>
              )}
            </p>
            <p className="mt-1 leading-relaxed text-ink-700">{p.why}</p>
            <p className="mt-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 leading-relaxed text-ink-800">
              <span className="font-semibold">Check before you buy:</span> {p.warning}
            </p>
            {p.rule && (
              <p className="mt-2 rounded-md border border-red-200 bg-red-50 px-3 py-2 leading-relaxed text-ink-900">
                <span className="font-semibold">Safety:</span> {p.rule}
              </p>
            )}
            <AffiliateAnchor
              href={partSearchUrl(p, eq)}
              productName={`${p.name}${eq ? ` (${eq})` : ""}`}
              placement="parts-search"
              className="mt-1 inline-flex min-h-[44px] items-center gap-1 py-2 text-sm font-semibold text-navy-700 underline decoration-amber-500 decoration-2 underline-offset-4 hover:text-navy-900"
            >
              {p.label}
              <span aria-hidden>↗</span>
            </AffiliateAnchor>
            {showSources && p.sources && p.sources.length > 0 && (
              <p className="mt-2 text-xs text-ink-500">
                Based on:{" "}
                {p.sources.map((s, i) => (
                  <span key={s.url}>
                    {i > 0 && ", "}
                    <a href={s.url} rel="noopener noreferrer" target="_blank" className="underline">
                      {s.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-ink-600">
        Not sure which model you have?{" "}
        <Link href="/advice/small-engine-model-number" className="border-b border-ink-300 text-navy-700 no-underline hover:text-navy-900">
          Where to find the model number on a lawn mower or snow blower
        </Link>
        .
      </p>
      <p data-fine-print className="mt-3 text-[11px] leading-relaxed text-ink-500">
        Affiliate links. As an Amazon Associate I earn from qualifying purchases, at no extra cost to you. The
        searches are editorial and do not mean we have tested or verified any listing. See{" "}
        <Link href="/affiliate-disclosure" className="border-b border-ink-300 text-ink-600 no-underline hover:text-navy-900">
          how we decide
        </Link>
        .
      </p>
    </aside>
  );
}
