/**
 * Vercel Web Analytics and Speed Insights endpoints for this project.
 *
 * Search bots that render pages were calling them, and Google counted each
 * call as a crawl request (15% of crawl requests, Search Console, Dec 2026).
 * The robots.txt rule only affects bots; real visitors are still counted. If
 * Vercel ever changes the paths, the rule simply stops matching.
 */
export const analyticsEndpointPaths = [
  "/338927316c95cc54/", // Web Analytics: script.js, view, event
  "/62f13b447c1b8384/", // Speed Insights: vitals
];
