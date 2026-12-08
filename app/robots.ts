import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/og.png",
          "/dashboard-og.png",
          "/api/og",
          "/architecture",
          "/playground",
          "/docs",
          "/docs/",
          "/.well-known/mcp.json",
          "/.well-known/oauth-protected-resource",
          "/dashboard",
          "/dashboard/login",
          "/dashboard/signup",
        ],
        disallow: [
          "/api/campaigns",
          "/api/leads",
          "/api/domains",
          "/api/inbox",
          "/api/knowledge",
          "/api/artifacts",
          "/api/ai",
          "/api/billing",
          "/api/user",
          "/api/api-keys",
          "/api/notifications",
          "/api/admin",
          "/api/webhooks",
          "/api/cron",
          "/api/indexnow",
          "/dashboard/campaigns",
          "/dashboard/inbox",
          "/dashboard/leads",
          "/dashboard/domains",
          "/dashboard/town-crier",
          "/dashboard/profile",
          "/dashboard/admin",
          "/p/",
        ],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}