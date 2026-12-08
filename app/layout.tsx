import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CookieBanner from "@/components/CookieBanner";
import RevealObserver from "@/components/ui/RevealObserver";
import JsonLd from "@/components/ui/JsonLd";
import { organizationSchema, softwareSchema, websiteSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-inter",
  adjustFontFallback: true,
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FFFFFF",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "MIDAS | Cold Email Infrastructure & Newsletters That Land in Primary",
    template: "%s | MIDAS",
  },
  description:
    "Dual-engine email infrastructure for cold B2B sequences and Town Crier newsletters. Automated mailbox rotation, Spintax, AI reply triage, and 99.4% inbox placement—start free.",
  applicationName: SITE.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/site.webmanifest",
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: "MIDAS — Cold Email & Newsletters Built to Land in Primary Inboxes",
    description:
      "Separate cold B2B outreach from newsletters with automated mailbox rotation, 1-line signup modals, AI reply triage, and bounce circuit breakers. Start free.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "MIDAS Autonomous Email Deliverability & Newsletter Infrastructure",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MIDAS — Cold Email & Newsletter Infrastructure",
    description:
      "99.4% primary inbox placement with programmatic mailbox rotation, Town Crier signup modals, and AI reply agents. Start free.",
    images: ["/og.png"],
    creator: "@pyrexxai",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <JsonLd data={[organizationSchema(), websiteSchema(), softwareSchema()]} />
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <a href="#main" className="skip-link">
            Skip to main content
          </a>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <RevealObserver />
          <CookieBanner />
        </ThemeProvider>

        <Script
          src="/api/public/town-crier/widget.js"
          strategy="afterInteractive"
        />

        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}