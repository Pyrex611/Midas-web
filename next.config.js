/** @type {import('next').NextConfig} */

const isDev = process.env.NODE_ENV !== "production";
const BACKEND_URL = (process.env.MIDAS_BACKEND_URL || "https://midas-aem.vercel.app").replace(/\/$/, "");

// Content Security Policy: Authorizes MIDAS API, same-origin widget, Lineicons fonts, and Supabase Auth
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' ${isDev ? "'unsafe-eval' " : ""}https://va.vercel-scripts.com https://midas-aem.vercel.app`,
  "style-src 'self' 'unsafe-inline' https://cdn.lineicons.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com https://cdn.lineicons.com",
  "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://midas-aem.vercel.app https://*.supabase.co",
  "manifest-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const nextConfig = {
  reactStrictMode: true,
  trailingSlash: false,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    remotePatterns: [],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        // Multi-Zone Dashboard SPA Proxy
        { source: "/dashboard", destination: `${BACKEND_URL}/dashboard` },
        { source: "/dashboard/:path*", destination: `${BACKEND_URL}/dashboard/:path*` },

        // Backend API Plane (local /api/og, /api/calendar/slots, /api/indexnow resolve first)
        { source: "/api/:path*", destination: `${BACKEND_URL}/api/:path*` },
        { source: "/mcp", destination: `${BACKEND_URL}/mcp` },

        // MCP Discovery & Registry Verification Metadata
        { source: "/.well-known/mcp.json", destination: `${BACKEND_URL}/.well-known/mcp.json` },
        { source: "/.well-known/mcp-registry-auth", destination: `${BACKEND_URL}/.well-known/mcp-registry-auth` },
        { source: "/.well-known/oauth-protected-resource", destination: `${BACKEND_URL}/.well-known/oauth-protected-resource` },
        { source: "/.well-known/oauth-protected-resource/:path*", destination: `${BACKEND_URL}/.well-known/oauth-protected-resource/:path*` },

        // SSR Developer Documentation Hub, Sub-Routes & Specification Twins
        { source: "/docs", destination: `${BACKEND_URL}/docs` },
        { source: "/docs/:path*", destination: `${BACKEND_URL}/docs/:path*` },
        { source: "/developers", destination: `${BACKEND_URL}/developers` },
        { source: "/docs.md", destination: `${BACKEND_URL}/docs.md` },
        { source: "/llms-full.txt", destination: `${BACKEND_URL}/llms-full.txt` },
        { source: "/openapi.json", destination: `${BACKEND_URL}/openapi.json` },

        // Architecture, BoFu Pricing, Benchmarks & Comparisons
        { source: "/architecture", destination: `${BACKEND_URL}/architecture` },
        { source: "/pricing", destination: `${BACKEND_URL}/pricing` },
        { source: "/deliverability-benchmarks", destination: `${BACKEND_URL}/deliverability-benchmarks` },
        { source: "/vs/:path*", destination: `${BACKEND_URL}/vs/:path*` },

        // Hosted Public Gong Archives & Subscriber Preference Centers
        { source: "/g/:path*", destination: `${BACKEND_URL}/g/:path*` },
        { source: "/p/:path*", destination: `${BACKEND_URL}/p/:path*` },
      ],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
      {
        source: "/:file(favicon.ico|favicon.svg|apple-touch-icon.png|site.webmanifest)",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/llms.txt",
        headers: [
          { key: "Content-Type", value: "text/plain; charset=utf-8" },
          { key: "Cache-Control", value: "public, max-age=86400" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;