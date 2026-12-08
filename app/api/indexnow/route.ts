import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

export const runtime = "edge";

const CORE_INDEX_URLS = [
  `${SITE.url}/`,
  `${SITE.url}/deliverability`,
  `${SITE.url}/deliverability-benchmarks`,
  `${SITE.url}/town-crier`,
  `${SITE.url}/pricing`,
  `${SITE.url}/playground`,
  `${SITE.url}/docs`,
  `${SITE.url}/docs/mcp-server`,
  `${SITE.url}/docs/shadow-dom-embeds`,
  `${SITE.url}/docs/outbound-api`,
  `${SITE.url}/docs/events-and-webhooks`,
  `${SITE.url}/vs/instantly`,
  `${SITE.url}/vs/smartlead`,
  `${SITE.url}/vs/lemlist`,
  `${SITE.url}/vs/woodpecker`,
  `${SITE.url}/vs/beehiiv`,
  `${SITE.url}/vs/mailchimp`,
  `${SITE.url}/vs/convertkit`,
];

export async function POST(req: Request) {
  const indexNowKey = process.env.INDEXNOW_KEY?.trim();
  const authSecret = (process.env.INDEXNOW_SECRET || process.env.CRON_SECRET)?.trim();

  if (!indexNowKey) {
    return NextResponse.json(
      { error: "INDEXNOW_KEY environment variable is not configured on midas-web." },
      { status: 501 }
    );
  }

  if (authSecret) {
    const authHeader = req.headers.get("authorization") || "";
    if (authHeader !== `Bearer ${authSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  let extraUrls: string[] = [];
  try {
    const body = await req.json();
    if (Array.isArray(body?.urls)) {
      extraUrls = body.urls.map(String).filter((u: string) => u.startsWith(SITE.url));
    }
  } catch {}

  const urlList = Array.from(new Set([...CORE_INDEX_URLS, ...extraUrls]));

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: new URL(SITE.url).hostname,
      key: indexNowKey,
      keyLocation: `${SITE.url}/${indexNowKey}.txt`,
      urlList,
    }),
  });

  return NextResponse.json({
    success: res.ok,
    indexNowStatus: res.status,
    submittedCount: urlList.length,
    urlList,
  });
}