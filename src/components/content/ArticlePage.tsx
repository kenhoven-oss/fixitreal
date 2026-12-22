import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { Section } from "@/components/ui/Section";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Prose } from "@/components/content/Prose";
import { FaqBlock } from "@/components/content/FaqBlock";
import { PullQuote } from "@/components/content/PullQuote";
import { QuickAnswer } from "@/components/content/QuickAnswer";
import { Citation } from "@/components/content/Citation";
import { AffiliateDisclosure } from "@/components/content/AffiliateDisclosure";
import { hasAffiliateContent } from "@/lib/affiliate-detect";
import { KeyTakeaway } from "@/components/content/KeyTakeaway";
import { CostEstimateBox } from "@/components/content/CostEstimateBox";
import { CostMethodology } from "@/components/content/CostMethodology";
import { PermitFeeTable } from "@/components/content/PermitFeeTable";
import { SafetyWarning } from "@/components/content/SafetyWarning";
import { KensTake } from "@/components/content/KensTake";
import { ReportPhoto } from "@/components/content/ReportPhoto";
import { ProjectPhoto } from "@/components/content/ProjectPhoto";
import { ProjectVideo } from "@/components/content/ProjectVideo";
import { YouTubeShort } from "@/components/content/YouTubeShort";
import { FairPriceChecker } from "@/components/content/FairPriceChecker";
import { DIYorHireVerdict } from "@/components/content/DIYorHireVerdict";
import { ContractorRedFlagsBlock } from "@/components/content/ContractorRedFlagsBlock";
import { ArticleProof } from "@/components/content/ArticleProof";
import { StateCostLinks } from "@/components/content/StateCostLinks";
import { HourlyRateByState } from "@/components/content/HourlyRateByState";
import { ChecklistCTA } from "@/components/marketing/ChecklistCTA";
import { PrintReadyFormsCTA } from "@/components/marketing/PrintReadyFormsCTA";
import { FreeFormCTA } from "@/components/marketing/FreeFormCTA";
import { NewsletterBlock } from "@/components/marketing/NewsletterBlock";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { ProductPicks } from "@/components/content/ProductPicks";
import { SmokeAlarmSaleByState } from "@/components/content/SmokeAlarmSaleByState";
import { DewPointCalculator } from "@/components/content/DewPointCalculator";
import { CondensationDecisionTree } from "@/components/content/CondensationDecisionTree";
import { FurnaceColdAirDecisionTree } from "@/components/content/FurnaceColdAirDecisionTree";
import { FrozenPipesDecisionTree } from "@/components/content/FrozenPipesDecisionTree";
import { ThermostatNoHeatDecisionTree } from "@/components/content/ThermostatNoHeatDecisionTree";
import { HeatPumpColdAirDecisionTree } from "@/components/content/HeatPumpColdAirDecisionTree";
import { BathFanDripDecisionTree } from "@/components/content/BathFanDripDecisionTree";
import { IceDamDecisionTree } from "@/components/content/IceDamDecisionTree";
import { WindowCondensationDiagram } from "@/components/content/WindowCondensationDiagram";
import { SnowBlowerTroubleshooter } from "@/components/tools/SnowBlowerTroubleshooter";
import { isOutdoorPowerArticle } from "@/content/outdoor-power-hub";
import { PartsSearchLinks } from "@/components/outdoor-power/PartsSearchLinks";
import { jsonLdScript, articleSchema, howToSchema } from "@/lib/jsonld";
import type { LoadedArticle } from "@/lib/articles-loader";
import { loadArticleTitle } from "@/lib/articles-loader";
import { getJob, jobHref } from "@/content/jobs";
import { kenHoven } from "@/content/authors/ken-hoven";
import { site } from "@/content/site";
import { extractToc } from "@/lib/toc";
import { TableOfContents } from "@/components/content/TableOfContents";
import { AdSlot } from "@/components/ads/AdSlot";
import { networxConfig, networxServesRegion } from "@/lib/networx";
import { QuoteRequestCTA } from "@/components/marketing/QuoteRequestCTA";
import { InlineQuoteSection } from "@/components/leadgen/InlineQuoteSection";
import { PriceBoxQuoteCta } from "@/components/leadgen/PriceBoxQuoteCta";
import { resolveNetworxFormId } from "@/lib/networx-forms";
import { adsConfig } from "@/lib/ads";
import { adPolicyForPillar, allowsInBodyQuoteCta, allowsPriceBoxQuoteCta } from "@/lib/ad-policy";
import {
  insertArticleAdSlots,
  insertInlineQuoteFormTag,
  insertPriceBoxCtaTag,
  insertQuoteCtaTag,
} from "@/lib/ad-placement";

type ArticlePageProps = {
  article: LoadedArticle;
};

const pillarLabel: Record<string, string> = {
  "diy-or-hire": "DIY or Hire",
  costs: "Repair Costs",
  advice: "Honest Advice",
  "home-inspection-repairs": "Inspection Repairs",
  "senior-home-safety": "Senior Home Safety",
  "emergency-repairs": "Emergency Repairs",
  "what-is-this": "What Is This?",
};

const mdxComponents = {
  PullQuote,
  QuickAnswer,
  Citation,
  KeyTakeaway,
  CostEstimateBox,
  CostMethodology,
  PermitFeeTable,
  SafetyWarning,
  KensTake,
  ReportPhoto,
  ProjectPhoto,
  ProjectVideo,
  YouTubeShort,
  FairPriceChecker,
  DIYorHireVerdict,
  ContractorRedFlagsBlock,
  ArticleProof,
  StateCostLinks,
  HourlyRateByState,
  ChecklistCTA,
  PrintReadyFormsCTA,
  FreeFormCTA,
  ProductPicks,
  SmokeAlarmSaleByState,
  DewPointCalculator,
  CondensationDecisionTree,
  ThermostatNoHeatDecisionTree,
  FurnaceColdAirDecisionTree,
  FrozenPipesDecisionTree,
  HeatPumpColdAirDecisionTree,
  BathFanDripDecisionTree,
  IceDamDecisionTree,
  WindowCondensationDiagram,
  SnowBlowerTroubleshooter,
  PartsSearchLinks,
  // Injected by insertArticleAdSlots() when advertising is enabled; renders
  // nothing otherwise. Not for hand-placement in article source.
  AdSlot,
  // Wide comparison tables scroll inside their own box on phones instead of
  // stretching the whole page sideways.
  table: ({ children }: { children?: React.ReactNode }) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full text-sm border-collapse">{children}</table>
    </div>
  ),
  a: ({ href, children }: { href?: string; children?: React.ReactNode }) =>
    href && /^https?:/.test(href) ? (
      <ExternalLink href={href}>{children}</ExternalLink>
    ) : (
      <a href={href} className="no-underline text-navy-700 hover:text-navy-900 underline decoration-amber-500">
        {children}
      </a>
    ),
};

export async function ArticlePage({ article }: ArticlePageProps) {
  const { frontmatter, content, path } = article;
  const pillar = frontmatter.pillar;

  /**
   * Show the affiliate banner only on articles that actually carry an
   * affiliate link.
   *
   * It used to render on all ~106 articles, including pure
   * consumer-advocate pieces with nothing to sell. "This article may
   * contain affiliate links" on a page with none reads as boilerplate,
   * which is exactly how a disclosure stops being read. Tying it to the
   * content means it is conspicuous where it matters and absent where it
   * would be noise. `content` is the raw MDX, so it covers both inline
   * markdown links and <ProductPicks> blocks. It also covers
   * <PartsSearchLinks> blocks, whose links are tagged Amazon searches.
   */
  const hasAffiliateLinks = hasAffiliateContent(content);

  const [relatedDecisionTitle, relatedCostTitle, relatedAdviceTitles] =
    await Promise.all([
      frontmatter.relatedDecision
        ? loadArticleTitle("diy-or-hire", frontmatter.relatedDecision)
        : Promise.resolve(null),
      frontmatter.relatedCost
        ? loadArticleTitle("costs", frontmatter.relatedCost)
        : Promise.resolve(null),
      frontmatter.relatedAdvice
        ? Promise.all(
            frontmatter.relatedAdvice.map((s) => loadArticleTitle("advice", s))
          )
        : Promise.resolve([]),
    ]);
  const relatedJobData = frontmatter.relatedJob
    ? getJob(frontmatter.relatedJob)
    : undefined;
  const publishDate = new Date(frontmatter.publishedAt);
  const updateDate = frontmatter.updatedAt
    ? new Date(frontmatter.updatedAt)
    : publishDate;
  const toc = extractToc(content);

  /**
   * Display advertising. The MDX body is only rewritten when ads are on;
   * with ads off the compiler sees the article byte-for-byte as authored.
   * Slot positions are chosen per article at build time by the rules in
   * src/lib/ad-placement.ts (section boundaries only, never next to safety,
   * calculator or product blocks) within the per-pillar cap from
   * src/lib/ad-policy.ts. `toc` and `hasAffiliateLinks` above deliberately
   * read the untouched `content`.
   */
  const adSource = adsConfig.adsEnabled
    ? insertArticleAdSlots(content, adPolicyForPillar(pillar)).source
    : content;
  // Pages with `inlineQuoteForm: true` carry the Networx form itself in the
  // body, at a safe section boundary around the middle of the article
  // (Ken, 2026-12-11: at the end, below Sources and the FAQ, almost nobody
  // reached it). That form is the page's one ask, so the early CTA box,
  // which sends readers away to /get-quotes, is left out there.
  // Emergency Repairs pages are first-ten-minutes safety content (ad-free
  // for the same reason, see ad-policy.ts): nothing is injected into the
  // body there. The form goes straight after the body, and pages without
  // the form keep the end-of-article box (allowsInBodyQuoteCta, 2026-12-21;
  // replaces the 2026-12-13 decision to keep the early box).
  // No US lead path on Canada pages (F-03): no early or end CTA box, no
  // call line, no embedded form.
  // Outdoor power equipment guides (the /outdoor-power set, or any article
  // using <PartsSearchLinks>) get no contractor-quote prompt, early box, inline
  // form or end box: home contractors do not repair small engines.
  const usLeadPath =
    networxServesRegion(frontmatter.region) &&
    !isOutdoorPowerArticle(pillar, frontmatter.slug, content);
  const inlineForm =
    frontmatter.inlineQuoteForm && networxConfig.formEnabled && usLeadPath && pillar !== "emergency-repairs"
      ? insertInlineQuoteFormTag(adSource)
      : { source: adSource, inserted: false };
  // Quote CTA sits at an early safe section boundary (Ken, 2026-11-11:
  // visible top-to-middle of the page); falls back to end-of-article below
  // when no boundary qualifies.
  const quoteCta =
    networxConfig.formEnabled && usLeadPath && !inlineForm.inserted && allowsInBodyQuoteCta(pillar)
      ? insertQuoteCtaTag(inlineForm.source)
      : { source: inlineForm.source, inserted: false };
  // Quote button under the first price box of /costs/* articles, added last so
  // it cannot move the ads, the form or the early box.
  const priceBoxCta =
    networxConfig.formEnabled && usLeadPath && allowsPriceBoxQuoteCta(pillar)
      ? insertPriceBoxCtaTag(quoteCta.source)
      : { source: quoteCta.source, inserted: false };
  // Category-specific Networx form for this page, or the default form.
  const quoteFormId = resolveNetworxFormId(frontmatter.networxForm, networxConfig) ?? undefined;

  /**
   * The injected <QuoteRequestCTA /> carries no props of its own (the tag is
   * written into the MDX by insertQuoteCtaTag), so bind the analytics
   * placement here. Headline stays generic on articles: job names in the
   * catalogue are imperative ("Replace a toilet") and do not read correctly
   * after "Get quotes for". Metro pages, which have a noun phrase and a
   * city, carry the specific headline instead.
   */
  const articleMdxComponents = {
    ...mdxComponents,
    QuoteRequestCTA: () => <QuoteRequestCTA placement={`article-${pillar}`} />,
    // Written into the MDX by insertInlineQuoteFormTag. Same analytics
    // placement name as the old end-of-page form, so funnel numbers compare
    // across the move.
    InlineQuoteSection: () => (
      <InlineQuoteSection placement={`${pillar}-${frontmatter.slug}`} formId={quoteFormId} className="mb-12" />
    ),
    // Written into the MDX by insertPriceBoxCtaTag.
    PriceBoxQuoteCta: () => (
      <PriceBoxQuoteCta href={frontmatter.inlineQuoteForm ? "#quote-form" : "/get-quotes"} />
    ),
  };
  const bodySource = priceBoxCta.source;

  const pillarInfo = site.pillars.find((p) => p.slug === pillar);

  const breadcrumbItems = [
    { name: "Home", href: "/" },
    { name: pillarLabel[pillar] ?? pillar, href: pillarInfo?.href ?? "/" },
    { name: frontmatter.title, href: path },
  ];

  return (
    <>
      <Section padding="md" size="lg">
        <Breadcrumb items={breadcrumbItems} />
      </Section>

      <Section padding="sm" size="md">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
          {pillarLabel[pillar]}
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl text-navy-900 leading-tight">
          {frontmatter.title}
        </h1>
        <p className="article-lede mt-5 text-lg text-ink-700 leading-relaxed max-w-3xl">
          {frontmatter.description}
        </p>
        <p className="mt-5 text-sm text-ink-500 flex flex-wrap gap-x-4 gap-y-1">
          <span>
            By{" "}
            <Link href={kenHoven.url} className="no-underline hover:text-navy-900">
              {kenHoven.name}
            </Link>
          </span>
          <span>
            Updated{" "}
            {updateDate.toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </span>
          <span>{frontmatter.readingMinutes} min read</span>
          {frontmatter.ymyl && (
            <span className="text-amber-800">
              · Safety-sensitive topic — consult a licensed pro
            </span>
          )}
        </p>
        <p className="mt-2 text-xs text-ink-600">
          <Link
            href="/about/methodology"
            className="no-underline hover:text-navy-900 border-b border-amber-500 pb-0.5"
          >
            How we research
          </Link>
          {" · "}
          <Link
            href="/about/editorial-standards"
            className="no-underline hover:text-navy-900 border-b border-amber-500 pb-0.5"
          >
            Editorial standards
          </Link>
        </p>

        {frontmatter.howTo && (
          <section
            aria-labelledby="howto-heading"
            className="mt-8 rounded-lg border border-amber-200 bg-amber-50/60 p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-700">
              Step-by-step
            </p>
            <h2
              id="howto-heading"
              className="mt-1 font-serif text-2xl text-navy-900 leading-snug"
            >
              {frontmatter.howTo.name}
            </h2>
            <p className="mt-2 text-sm text-ink-700 flex flex-wrap gap-x-4 gap-y-1">
              {frontmatter.howTo.totalMinutes && (
                <span>⏱ {frontmatter.howTo.totalMinutes} minutes</span>
              )}
              {frontmatter.howTo.estimatedCostLow !== undefined &&
                frontmatter.howTo.estimatedCostHigh !== undefined && (
                  <span>
                    ${frontmatter.howTo.estimatedCostLow}–$
                    {frontmatter.howTo.estimatedCostHigh}
                  </span>
                )}
              <span>{frontmatter.howTo.steps.length} steps</span>
            </p>
            {(frontmatter.howTo.tools?.length ||
              frontmatter.howTo.supplies?.length) && (
              <div className="mt-4 grid gap-4 sm:grid-cols-2 text-sm">
                {!!frontmatter.howTo.tools?.length && (
                  <div>
                    <p className="font-semibold text-navy-900">Tools</p>
                    <ul className="mt-1 list-disc pl-5 text-ink-700">
                      {frontmatter.howTo.tools.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {!!frontmatter.howTo.supplies?.length && (
                  <div>
                    <p className="font-semibold text-navy-900">Supplies</p>
                    <ul className="mt-1 list-disc pl-5 text-ink-700">
                      {frontmatter.howTo.supplies.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
            <ol className="mt-5 space-y-4">
              {frontmatter.howTo.steps.map((s, i) => (
                <li key={s.name} className="flex gap-4">
                  <span
                    aria-hidden
                    className="shrink-0 inline-flex h-7 w-7 items-center justify-center rounded-full bg-navy-900 text-white text-sm font-semibold"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-navy-900">{s.name}</p>
                    <p className="mt-1 text-ink-700 leading-relaxed">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {toc.length >= 3 && (
          <details className="mt-6 group rounded-lg border border-ink-200 bg-ink-50 open:bg-white open:shadow-sm">
            <summary className="cursor-pointer list-none px-5 py-3 text-sm font-semibold text-navy-900 select-none flex items-center justify-between">
              <span>
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-amber-700 mr-2">
                  Contents
                </span>
                {toc.length} sections
              </span>
              <span
                aria-hidden
                className="text-ink-500 group-open:rotate-180 transition-transform"
              >
                ▾
              </span>
            </summary>
            <div className="px-5 pb-5 pt-1">
              <TableOfContents items={toc} />
            </div>
          </details>
        )}

        {/* Sits directly above the body so readers pass it before the first
            affiliate link in the text, which is what the FTC asks for; it does
            not need to be in the header to count. */}
        {hasAffiliateLinks && <AffiliateDisclosure variant="banner" />}

        <div className="mt-8">
          <Prose>
            <MDXRemote
              source={bodySource}
              components={articleMdxComponents}
              options={{
                mdxOptions: {
                  remarkPlugins: [remarkGfm],
                  rehypePlugins: [
                    rehypeSlug,
                    [
                      rehypeAutolinkHeadings,
                      {
                        behavior: "wrap",
                        properties: {
                          className: "heading-anchor",
                          ariaLabel: "Link to this section",
                        },
                      },
                    ],
                  ],
                },
              }}
            />
          </Prose>
        </div>

        {/* Fallback when no section boundary in the body qualifies: the form
            goes straight after the article, above Sources and the FAQ. */}
        {usLeadPath && frontmatter.inlineQuoteForm && !inlineForm.inserted && (
          <InlineQuoteSection placement={`${pillar}-${frontmatter.slug}`} formId={quoteFormId} />
        )}

        {frontmatter.citations.length > 0 && (
          <div className="mt-12 pt-6 border-t border-ink-200">
            <h2 className="font-serif text-xl text-navy-900">Sources</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {frontmatter.citations.map((c) => (
                <li key={c.url}>
                  <ExternalLink href={c.url}>{c.label}</ExternalLink>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* End-of-article box on every article (2026-11-25): a reader who
            finishes has just decided whether to hire. Skipped where the full
            form is embedded below instead. */}
        {usLeadPath && !frontmatter.inlineQuoteForm && (
          <QuoteRequestCTA placement={`article-${pillar}-end`} />
        )}

        {frontmatter.faq && frontmatter.faq.length > 0 && (
          <FaqBlock items={frontmatter.faq} />
        )}

        <div className="mt-12">
          <h2 className="font-serif text-2xl text-navy-900">Related</h2>
          <ul className="mt-4 space-y-2">
            {frontmatter.relatedDecision && (
              <li>
                <Link
                  href={`/diy-or-hire/${frontmatter.relatedDecision}`}
                  className="no-underline text-navy-700 hover:text-navy-900"
                >
                  → {relatedDecisionTitle ?? frontmatter.relatedDecision.replace(/-/g, " ")}
                </Link>
              </li>
            )}
            {frontmatter.relatedCost && (
              <li>
                <Link
                  href={`/costs/${frontmatter.relatedCost}`}
                  className="no-underline text-navy-700 hover:text-navy-900"
                >
                  → {relatedCostTitle ?? frontmatter.relatedCost.replace(/-/g, " ")}
                </Link>
              </li>
            )}
            {frontmatter.relatedAdvice?.map((slug, i) => (
              <li key={slug}>
                <Link
                  href={`/advice/${slug}`}
                  className="no-underline text-navy-700 hover:text-navy-900"
                >
                  → {relatedAdviceTitles[i] ?? slug.replace(/-/g, " ")}
                </Link>
              </li>
            ))}
            {frontmatter.relatedJob &&
              jobHref(frontmatter.relatedJob) !==
                (frontmatter.relatedDecision ? `/diy-or-hire/${frontmatter.relatedDecision}` : "") && (
              <li>
                <Link
                  href={jobHref(frontmatter.relatedJob)}
                  className="no-underline text-navy-700 hover:text-navy-900"
                >
                  → {relatedJobData?.shortTitle ?? frontmatter.relatedJob.replace(/-/g, " ")}
                </Link>
              </li>
            )}
            {frontmatter.related
              ?.filter((r) => {
                // Skip anything the typed shortcuts above already rendered —
                // the same href twice in one "Related" list reads as a
                // template bug and is one in crawler audits.
                const typed = new Set<string>([
                  frontmatter.relatedDecision ? `/diy-or-hire/${frontmatter.relatedDecision}` : "",
                  frontmatter.relatedCost ? `/costs/${frontmatter.relatedCost}` : "",
                  frontmatter.relatedJob ? jobHref(frontmatter.relatedJob) : "",
                  ...(frontmatter.relatedAdvice ?? []).map((a) => `/advice/${a}`),
                ]);
                return !typed.has(r.path);
              })
              .filter((r, i, arr) => arr.findIndex((x) => x.path === r.path) === i)
              .map((r) => {
              const fallbackLabel = r.path
                .replace(/^\//, "")
                .split("/")
                .pop()!
                .replace(/-/g, " ");
              return (
                <li key={r.path}>
                  <Link
                    href={r.path}
                    className="no-underline text-navy-700 hover:text-navy-900"
                  >
                    → {r.label ?? fallbackLabel}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </Section>

      <Section padding="lg" size="md">
        <NewsletterBlock variant="inline" pillar={pillar} />
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdScript([
          articleSchema({
            headline: frontmatter.title,
            description: frontmatter.description,
            url: path,
            datePublished: frontmatter.publishedAt,
            dateModified: frontmatter.updatedAt ?? frontmatter.publishedAt,
            authorUrl: kenHoven.url,
            authorName: kenHoven.name,
            authorImage: kenHoven.photo,
            authorJobTitle: kenHoven.role,
            authorDescription: kenHoven.shortBio,
            authorSameAs: [kenHoven.social.linkedin].filter(Boolean) as string[],
            articleSection: pillarLabel[pillar],
            region: frontmatter.region,
          }),
          ...(frontmatter.howTo
            ? [
                howToSchema({
                  name: frontmatter.howTo.name,
                  description: frontmatter.description,
                  url: path,
                  totalMinutes: frontmatter.howTo.totalMinutes,
                  estimatedCostLow: frontmatter.howTo.estimatedCostLow,
                  estimatedCostHigh: frontmatter.howTo.estimatedCostHigh,
                  supplies: frontmatter.howTo.supplies
                    ? [...frontmatter.howTo.supplies]
                    : undefined,
                  tools: frontmatter.howTo.tools
                    ? [...frontmatter.howTo.tools]
                    : undefined,
                  steps: frontmatter.howTo.steps.map((s) => ({
                    name: s.name,
                    text: s.text,
                  })),
                }),
              ]
            : []),
        ])}
      />
    </>
  );
}
