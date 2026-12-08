import type { Metadata } from "next";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { LEGAL_UPDATED, SITE } from "@/lib/site";

const DESCRIPTION =
  "Terms of service, acceptable use policies, and deliverability service level agreements for MIDAS.";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: DESCRIPTION,
  path: "/terms-of-service",
});

const TOC = [
  "1. ACCEPTANCE OF TERMS",
  "2. DESCRIPTION OF SERVICE",
  "3. ACCEPTABLE USE & ANTI-SPAM",
  "4. SENDER REPUTATION RESPONSIBILITY",
  "5. QUOTA BOUNDING & FAIR USE",
  "6. TERMINATION & SUSPENSION",
  "7. LIMITATION OF LIABILITY",
  "8. GOVERNING LAW & ARBITRATION",
  "9. CONTACT INFORMATION",
];

export default function TermsOfServicePage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: "MIDAS Terms of Service",
          description: DESCRIPTION,
          path: "/terms-of-service",
          dateModified: LEGAL_UPDATED,
        })}
      />

      <PageHeader
        trail={[{ name: "Terms of Service", path: "/terms-of-service" }]}
        eyebrow="Legal &amp; Trust"
        title="Terms of Service"
      >
        midas.pyrexxai.com · Last Updated: {LEGAL_UPDATED} | Effective: October 15, 2026
      </PageHeader>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <nav className="hidden lg:block lg:col-span-3 sticky top-28 space-y-1 text-xs text-midas-muted" aria-label="Table of Contents">
            {TOC.map((heading, i) => (
              <a
                key={heading}
                href={`#s${i + 1}`}
                className="block p-1.5 rounded-lg hover:bg-midas-tint hover:text-midas-ink transition-colors"
              >
                {heading}
              </a>
            ))}
          </nav>

          <article className="lg:col-span-9 space-y-8 text-sm text-midas-muted leading-relaxed">
            <div className="p-5 bg-amber-50 border-l-4 border-amber-500 rounded-r-2xl space-y-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">Legally Binding Agreement</h3>
              <p className="text-xs text-amber-950 leading-relaxed">
                By provisioning accounts or connecting sending domains through MIDAS, you agree to these Terms of Service.
                We enforce strict anti-spam compliance to protect platform-wide deliverability.
              </p>
            </div>

            <section className="space-y-3">
              <h2 id="s1" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                1. ACCEPTANCE OF TERMS
              </h2>
              <p>
                These Terms govern access to the MIDAS platform. If you represent an enterprise or agency, you affirm that you
                hold legal authority to bind that entity to these commitments.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s2" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                2. DESCRIPTION OF SERVICE
              </h2>
              <p>
                MIDAS provides software infrastructure for cold outreach orchestration, mailbox warmup pacing, BIMI/DMARC management,
                and Town Crier newsletter broadcasting.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s3" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                3. ACCEPTABLE USE &amp; ANTI-SPAM
              </h2>
              <p>
                Users must comply with all applicable telecommunications laws, including CAN-SPAM, CASL, and GDPR. Users may not:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs">
                <li>Send outreach to harvested or non-consensual consumer data without appropriate commercial justification;</li>
                <li>Bypass automated unsubscribe headers or remove required physical postal address disclosures;</li>
                <li>Transmit deceptive subject lines or false sender header identity information.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 id="s4" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                4. SENDER REPUTATION RESPONSIBILITY
              </h2>
              <p>
                Users are solely responsible for verifying the legitimacy of their contact records. If a domain trips the automated
                circuit breaker (&ge; 5% bounce rate or &ge; 0.3% spam complaint rate), MIDAS reserves the right to suspend dispatch.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s5" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                5. QUOTA BOUNDING &amp; FAIR USE
              </h2>
              <p>
                All campaign and newsletter dispatch sweeps operate under bounded queue limits (≤ 5 sends per tick with cooldowns)
                to prevent shared infrastructure degradation.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s6" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                6. TERMINATION &amp; SUSPENSION
              </h2>
              <p>
                Accounts violating anti-spam policies or repeatedly triggering ISP blacklist events may be terminated immediately
                without refund.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s7" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                7. LIMITATION OF LIABILITY
              </h2>
              <p>
                MIDAS PROVIDES SOFTWARE ON AN &quot;AS IS&quot; BASIS. TOTAL LIABILITY FOR ANY CLAIM SHALL NOT EXCEED THE TOTAL FEES
                PAID BY USER IN THE THREE (3) MONTHS PRECEDING THE CLAIM.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s8" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                8. GOVERNING LAW &amp; ARBITRATION
              </h2>
              <p>
                These Terms are governed by the laws of the State of Delaware, USA. Disputes shall be resolved via binding
                arbitration administered by the American Arbitration Association.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s9" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                9. CONTACT INFORMATION
              </h2>
              <p className="font-mono text-xs">
                Legal: legal@pyrexxai.com <br />
                General: {SITE.email} <br />
                Entity: {SITE.legalName}
              </p>
            </section>
          </article>

        </div>
      </Section>
    </>
  );
}