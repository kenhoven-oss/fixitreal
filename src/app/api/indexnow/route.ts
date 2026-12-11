import { NextResponse } from "next/server";
import { submitToIndexNow } from "@/lib/indexnow";
import sitemap from "@/app/sitemap";

/**
 * IndexNow trigger — manual or via Vercel Cron.
 *
 * Auth accepts ANY of:
 *   1. Genuine Vercel Cron invocation — identified by Vercel's
 *      `user-agent: vercel-cron/1.0` request header. This is what the
 *      daily cron in vercel.json uses, so the cron works with ZERO env
 *      configuration. The action is low-risk (it only submits our own
 *      public sitemap URLs to IndexNow), so this is an appropriate bar.
 *   2. Authorization: Bearer <CRON_SECRET> — the stricter Vercel-
 *      recommended pattern. If you set CRON_SECRET in Project Settings →
 *      Environment Variables, Vercel auto-injects this header and we
 *      verify it. Optional hardening on top of (1).
 *   3. GET /api/indexnow?token=<INDEXNOW_AUTH_TOKEN> — ad-hoc manual
 *      trigger (curl/postman) after a content batch ships. Optional.
 *
 * vercel.json wires the daily cron:
 *   { "crons": [{ "path": "/api/indexnow", "schedule": "0 6 * * *" }] }
 *
 * Note: Google does not use IndexNow; this primarily speeds Bing/Yandex.
 */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const provided = url.searchParams.get("token");
  const manualToken = process.env.INDEXNOW_AUTH_TOKEN;
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = req.headers.get("authorization");
  const userAgent = req.headers.get("user-agent") ?? "";

  // Vercel cron invocations carry this user-agent. Documented at
  // https://vercel.com/docs/cron-jobs — lets the cron run with no env setup.
  const isVercelCron = userAgent.startsWith("vercel-cron/");
  const isCronSecretCall =
    cronSecret !== undefined && authHeader === `Bearer ${cronSecret}`;
  const isManualCall = manualToken !== undefined && provided === manualToken;

  if (!isVercelCron && !isCronSecretCall && !isManualCall) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  // Submit only URLs that are in the sitemap (so never a noindexed state,
  // non-primary metro or short glossary page) AND whose lastmod falls in the
  // last few days. IndexNow's guidance is to submit changed URLs only; the
  // old version re-sent ~630 noindexed URLs every day. sitemap.ts keeps
  // lastmod honest, so "changed recently" here means the content changed.
  const RECENT_DAYS = 3;
  const cutoff = Date.now() - RECENT_DAYS * 24 * 60 * 60 * 1000;
  const entries = await sitemap();
  const allUrls = entries
    .filter((e) => {
      if (!e.lastModified) return false;
      const t = new Date(e.lastModified).getTime();
      return Number.isFinite(t) && t >= cutoff;
    })
    .map((e) => e.url);

  if (allUrls.length === 0) {
    return NextResponse.json({ submitted: 0, batches: [] });
  }

  // IndexNow accepts up to 10,000 URLs per request. We chunk at 1,000 to
  // be friendly and let us see per-batch status.
  const chunkSize = 1000;
  const results: Array<{ batch: number; count: number; status: number }> = [];

  for (let i = 0; i < allUrls.length; i += chunkSize) {
    const chunk = allUrls.slice(i, i + chunkSize);
    const status = await submitToIndexNow(chunk);
    results.push({
      batch: i / chunkSize + 1,
      count: chunk.length,
      status,
    });
    // Tiny pause between batches to avoid rate limits.
    if (i + chunkSize < allUrls.length) {
      await new Promise((r) => setTimeout(r, 250));
    }
  }

  return NextResponse.json({
    submitted: allUrls.length,
    batches: results,
  });
}
