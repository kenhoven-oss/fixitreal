import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The Dec 2026 content brief proposed this guide at a root-level URL.
      // Articles live under /advice/, so the brief's path forwards there.
      {
        source: "/stop-window-condensation-winter",
        destination: "/advice/stop-window-condensation-winter",
        permanent: true,
      },
      // Dec 2026 SEO audit: /costs/drywall-repair duplicated the drywall patch
      // cost guide (same price-by-hole-size table, conflicting numbers). Google
      // already ranked the patch page for "drywall repair cost", so the repair
      // page's unique sections were merged into it and the URL forwards there.
      {
        source: "/costs/drywall-repair",
        destination: "/costs/drywall-patch-cost",
        permanent: true,
      },
      // ----------------------------------------------------------------------
      // Duplicate URL consolidation: 301 from the /tools/diy-or-hire/<job> tool
      // pages to the corresponding /diy-or-hire/<article> long-form articles.
      //
      // Both URLs previously served substantially-overlapping content (verdict,
      // cost comparison, when-to-DIY vs when-to-hire). The article is the
      // stronger long-form result; the tool page added an interactive verdict
      // banner but the article carries the same information in narrative form.
      // Consolidating to the article eliminates keyword cannibalization.
      //
      // Pass 8 added a canonical-tag override pointing job → article. That's
      // still in place as defense-in-depth. This redirect is the primary fix.
      //
      // Permanent (301) — these old URLs are not coming back.
      // ----------------------------------------------------------------------
      {
        source: "/tools/diy-or-hire/replace-toilet",
        destination: "/diy-or-hire/toilet",
        permanent: true,
      },
      {
        source: "/tools/diy-or-hire/replace-garbage-disposal",
        destination: "/diy-or-hire/garbage-disposal",
        permanent: true,
      },
      {
        source: "/tools/diy-or-hire/install-ceiling-fan",
        destination: "/diy-or-hire/ceiling-fan",
        permanent: true,
      },
      {
        source: "/tools/diy-or-hire/install-dishwasher",
        destination: "/diy-or-hire/dishwasher",
        permanent: true,
      },
      {
        source: "/tools/diy-or-hire/install-garage-door-opener",
        destination: "/diy-or-hire/garage-door-opener",
        permanent: true,
      },
      // Pass 10: 3 additional duplicates whose job records didn't carry an
      // explicit relatedArticles.decision field but whose slugs map clearly
      // to existing /diy-or-hire/<article> long-form content.
      {
        source: "/tools/diy-or-hire/replace-water-heater",
        destination: "/diy-or-hire/water-heater",
        permanent: true,
      },
      {
        source: "/tools/diy-or-hire/unclog-drain",
        destination: "/diy-or-hire/unclog-drain",
        permanent: true,
      },
      {
        source: "/tools/diy-or-hire/replace-outlet-gfci",
        destination: "/diy-or-hire/gfci-outlet",
        permanent: true,
      },
      // ----------------------------------------------------------------------
      // Inspection cluster: 301 from the shorter /inspection/<slug> path to
      // the canonical /home-inspection-repairs/<slug> URLs. Some editorial
      // references and external link campaigns use the shorter path; these
      // redirects consolidate the link equity onto the live articles.
      // ----------------------------------------------------------------------
      {
        source: "/inspection/seller-repair-credit-vs-repairs",
        destination: "/home-inspection-repairs/repair-credit-vs-fix-before-closing",
        permanent: true,
      },
      {
        source: "/inspection/can-seller-refuse-repairs",
        destination: "/home-inspection-repairs/seller-refuse-repair-requests",
        permanent: true,
      },
      {
        source: "/inspection/what-repairs-are-required-after-home-inspection",
        destination: "/home-inspection-repairs/which-inspection-repairs-sellers-must-fix",
        permanent: true,
      },
      {
        source: "/inspection/buyer-repair-request-response",
        destination: "/home-inspection-repairs/buyer-repair-request-response",
        permanent: true,
      },
      {
        source: "/inspection/smoke-detector-replacement-before-selling",
        destination: "/home-inspection-repairs/sellers-replace-smoke-detectors-before-closing",
        permanent: true,
      },
      // Catch-all for any other /inspection/<slug> references; rewrites to
      // the same slug under the canonical pillar path.
      {
        source: "/inspection/:slug*",
        destination: "/home-inspection-repairs/:slug*",
        permanent: true,
      },
      // ----------------------------------------------------------------------
      // Author rename: the site's founder byline was renamed from
      // "lee-hoven" to "ken-hoven" (see commit a60f267). The old author-page
      // URL was live long enough for Google to index it and is still being
      // recrawled — it currently 404s (GSC: "Not found (404)", first
      // detected 6/2/26). Redirect the old slug to the current one instead
      // of leaving a dead link for anyone who bookmarked or linked to it.
      // ----------------------------------------------------------------------
      {
        source: "/about/authors/lee-hoven",
        destination: "/about/authors/ken-hoven",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
