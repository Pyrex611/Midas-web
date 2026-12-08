import type { Metadata } from "next";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import { LEGAL_UPDATED, SITE } from "@/lib/site";

const DESCRIPTION =
  "MIDAS website privacy policy, CAN-SPAM/CASL compliance commitments, and data protection practices.";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: DESCRIPTION,
  path: "/privacy-policy",
});

const TOC = [
  "1. WHO WE ARE",
  "2. INFORMATION WE COLLECT",
  "3. HOW WE USE YOUR INFORMATION",
  "4. SENDER IDENTITY & COMPLIANCE",
  "5. ZERO MODEL TRAINING ON PROSPECT DATA",
  "6. DATA RETENTION POLICY",
  "7. COOKIES & TRACKING",
  "8. YOUR PRIVACY RIGHTS",
  "9. SECURITY & ENCRYPTION",
  "10. CONTACT INFORMATION",
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          name: "MIDAS Privacy Policy",
          description: DESCRIPTION,
          path: "/privacy-policy",
          dateModified: LEGAL_UPDATED,
        })}
      />

      <PageHeader
        trail={[{ name: "Privacy Policy", path: "/privacy-policy" }]}
        eyebrow="Legal &amp; Trust"
        title="Privacy Policy"
      >
        midas.pyrexxai.com · Last Updated: {LEGAL_UPDATED} | Effective: October 15, 2026
      </PageHeader>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sticky Table of Contents on Desktop */}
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

          {/* Legal Text Body */}
          <article className="lg:col-span-9 space-y-8 text-sm text-midas-muted leading-relaxed">
            <div className="p-5 bg-midas-tint border-l-4 border-midas-purple rounded-r-2xl space-y-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-midas-purple">Plain-English Summary</h3>
              <p className="text-xs text-midas-ink leading-relaxed">
                MIDAS provisions outbound deliverability and newsletter broadcasting software. We strictly do not sell your
                contact records, campaign leads, or telemetry data to any third party. Ever.
              </p>
            </div>

            <section className="space-y-3">
              <h2 id="s1" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                1. WHO WE ARE
              </h2>
              <p>
                {SITE.legalName} (&quot;MIDAS&quot;, &quot;we&quot;, &quot;us&quot;) operates the MIDAS Email Management System.
                Our registered address, data protection contacts, and jurisdiction are governed under the State of Delaware, USA.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s2" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                2. INFORMATION WE COLLECT
              </h2>
              <p>We collect information you provide directly, including user names, work emails, corporate domain names, and API keys:</p>
              <ul className="list-disc pl-5 space-y-1 text-xs">
                <li>Account registration credentials and profile identifiers;</li>
                <li>DNS records and domain credentials for sending authorization;</li>
                <li>Subscriber lists and campaign recipient data provided for delivery;</li>
                <li>Anonymous delivery telemetry (open tracking, click forwarding, bounce logs).</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 id="s3" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                3. HOW WE USE YOUR INFORMATION
              </h2>
              <p>We use collected data solely to execute deliverability operations, pacing sweeps, and authenticated email transmissions:</p>
              <ul className="list-disc pl-5 space-y-1 text-xs">
                <li>Authenticating outbound mailboxes across your designated domains;</li>
                <li>Enforcing automated warmup schedules and deliverability circuit breakers;</li>
                <li>Managing RFC-8058 one-click opt-out suppression registries.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 id="s4" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                4. SENDER IDENTITY &amp; COMPLIANCE
              </h2>
              <p>
                All campaigns orchestrated through MIDAS must comply with federal CAN-SPAM and CASL regulations. Senders
                must provide valid registered physical postal addresses in their workspace settings and respect automated opt-outs.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s5" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                5. ZERO MODEL TRAINING ON PROSPECT DATA
              </h2>
              <p>
                MIDAS strictly enforces private API agreements with all LLM providers. Your prospective lead lists, customer
                inbox replies, and proprietary templates are never used to train public foundation models.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s6" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                6. DATA RETENTION POLICY
              </h2>
              <p>
                Outbound telemetry logs are retained for 90 days for deliverability health calculation, after which raw message
                contents are purged from live buffers.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s7" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                7. COOKIES &amp; TRACKING
              </h2>
              <p>
                We use strictly necessary cookies to maintain session states and security authentication. We do not use third-party
                advertising tracker beacons.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s8" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                8. YOUR PRIVACY RIGHTS
              </h2>
              <p>
                You may request access to, correction of, or permanent deletion of your account records at any time by contacting{" "}
                <a href={`mailto:${SITE.privacyEmail}`} className="text-midas-purple font-semibold hover:underline">
                  {SITE.privacyEmail}
                </a>.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s9" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                9. SECURITY &amp; ENCRYPTION
              </h2>
              <p>
                All data in transit is encrypted using TLS 1.3. Third-party provider API keys are encrypted at rest using AES-256-GCM
                before database persistence.
              </p>
            </section>

            <section className="space-y-3">
              <h2 id="s10" className="text-lg font-bold text-midas-ink pt-2 scroll-mt-28 border-b border-midas-line pb-2">
                10. CONTACT INFORMATION
              </h2>
              <p>For inquiries regarding data protection policies:</p>
              <p className="font-mono text-xs">
                Email: {SITE.privacyEmail} <br />
                Entity: {SITE.legalName} <br />
                Jurisdiction: State of Delaware, USA
              </p>
            </section>
          </article>

        </div>
      </Section>
    </>
  );
}