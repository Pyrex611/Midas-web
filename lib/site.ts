/**
 * Single source of truth for MIDAS site-wide metadata, endpoints, and branding constants.
 */
export const SITE = {
  name: "MIDAS",
  legalName: "Pyrexx Technologies Inc.",
  tagline: "Autonomous Outbound & Deliverability Infrastructure",
  url: "https://midas.pyrexxai.com",
  email: "hello@pyrexxai.com",
  privacyEmail: "privacy@pyrexxai.com",
  securityEmail: "security@pyrexxai.com",
  careersEmail: "careers@pyrexxai.com",
  phone: "+1 (302) 337-6310",
  phoneHref: "tel:+13023376310",
  founder: "Clifford Bulya",
  founderTitle: "Founder & Lead Architect",
  social: [
    { label: "GitHub", href: "https://github.com/PyrexxAI" },
    { label: "LinkedIn", href: "https://linkedin.com/company/pyrexxai" },
    { label: "X (Twitter)", href: "https://x.com/pyrexxai" },
  ],
} as const;

export const BOOK_DEMO_HREF = "/book-demo";

/** ISO date representing content and legal freshness */
export const CONTENT_UPDATED = "2026-11-09";
export const LEGAL_UPDATED = "2026-10-15";

export function absoluteUrl(path = "/"): string {
  return path === "/" ? SITE.url : `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}