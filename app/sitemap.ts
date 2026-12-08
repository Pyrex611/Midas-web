import type { MetadataRoute } from "next";
import { CONTENT_UPDATED, LEGAL_UPDATED, SITE } from "@/lib/site";

export const revalidate = 3600;

interface SitemapEntry {
  path: string;
  priority: number;
  freq: MetadataRoute.Sitemap[number]["changeFrequency"];
  updated?: string;
}

const NATIVE_AND_PROXIED_PAGES: SitemapEntry[] = [
  { path: "", priority: 1.0, freq: "weekly" },
  { path: "/playground", priority: 0.95, freq: "weekly" },
  { path: "/architecture", priority: 0.95, freq: "monthly" },
  { path: "/deliverability", priority: 0.9, freq: "monthly" },
  { path: "/town-crier", priority: 0.9, freq: "monthly" },
  { path: "/book-demo", priority: 0.95, freq: "monthly" },
  { path: "/careers", priority: 0.6, freq: "monthly" },
  { path: "/about", priority: 0.7, freq: "monthly" },
  { path: "/contact", priority: 0.7, freq: "monthly" },
  { path: "/privacy-policy", priority: 0.4, freq: "yearly", updated: LEGAL_UPDATED },
  { path: "/terms-of-service", priority: 0.4, freq: "yearly", updated: LEGAL_UPDATED },
  { path: "/pricing", priority: 0.95, freq: "weekly" },
  { path: "/deliverability-benchmarks", priority: 0.9, freq: "monthly" },
  { path: "/docs", priority: 0.95, freq: "weekly" },
  { path: "/docs/mcp-server", priority: 0.95, freq: "weekly" },
  { path: "/docs/shadow-dom-embeds", priority: 0.95, freq: "weekly" },
  { path: "/docs/outbound-api", priority: 0.9, freq: "weekly" },
  { path: "/docs/events-and-webhooks", priority: 0.9, freq: "weekly" },
  { path: "/vs/ozigi", priority: 0.85, freq: "monthly" },
  { path: "/vs/instantly", priority: 0.85, freq: "monthly" },
  { path: "/vs/smartlead", priority: 0.85, freq: "monthly" },
  { path: "/vs/lemlist", priority: 0.85, freq: "monthly" },
  { path: "/vs/woodpecker", priority: 0.85, freq: "monthly" },
  { path: "/vs/beehiiv", priority: 0.85, freq: "monthly" },
  { path: "/vs/mailchimp", priority: 0.85, freq: "monthly" },
  { path: "/vs/convertkit", priority: 0.85, freq: "monthly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseEntries: MetadataRoute.Sitemap = NATIVE_AND_PROXIED_PAGES.map((p) => ({
    url: `${SITE.url}${p.path}`,
    lastModified: new Date(p.updated ?? CONTENT_UPDATED),
    changeFrequency: p.freq,
    priority: p.priority,
  }));

  const backendUrl = (process.env.MIDAS_BACKEND_URL || "https://midas-aem.vercel.app").replace(/\/$/, "");
  const dynamicEntries: MetadataRoute.Sitemap = [];

  try {
    const res = await fetch(`${backendUrl}/sitemap.xml`, {
      signal: AbortSignal.timeout(3000),
      next: { revalidate: 3600 },
    });

    if (res.ok) {
      const xml = await res.text();
      const locMatches = xml.match(/<loc>(https?:\/\/[^<]+)<\/loc>/g) || [];
      const now = new Date();

      for (const locTag of locMatches) {
        const rawUrl = locTag.replace(/<\/?loc>/g, "").trim();
        try {
          const parsed = new URL(rawUrl);
          if (parsed.pathname.startsWith("/g/")) {
            dynamicEntries.push({
              url: `${SITE.url}${parsed.pathname}`,
              lastModified: now,
              changeFrequency: "weekly",
              priority: 0.7,
            });
          }
        } catch {}
      }
    }
  } catch {}

  return [...baseEntries, ...dynamicEntries];
}