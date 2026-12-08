import Link from "next/link";
import { CheckCircle2, Globe, Shield, Sparkles, TrendingUp, Zap } from "lucide-react";
import type { Metadata } from "next";
import CtaBand from "@/components/ui/CtaBand";
import IconTile, { Tone } from "@/components/ui/IconTile";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import { Section, SectionHead } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { BOOK_DEMO_HREF } from "@/lib/site";

const DESCRIPTION =
  "Explore how MIDAS protects your sender reputation with programmatic mailbox rotation, automated warmup pacing, anti-fingerprinting Spintax, and real-time deliverability circuit breakers.";

export const metadata: Metadata = buildMetadata({
  title: "Deliverability Infrastructure & Sender Protection",
  description: DESCRIPTION,
  path: "/deliverability",
});

const PILLARS = [
  {
    icon: Globe,
    tone: "violet" as Tone,
    title: "Programmatic Mailbox Distribution",
    desc: "We split your corporate identity across an isolated network of dedicated sending inboxes. Outbound volume is balanced evenly so no single domain ever triggers email provider alarms.",
  },
  {
    icon: TrendingUp,
    tone: "gold" as Tone,
    title: "Automated Warmup Pacing",
    desc: "New sender addresses begin at 20 emails per day and automatically ramp by +5 each day. This mirrors organic human behavior and guarantees sustained high sender scores.",
  },
  {
    icon: Shield,
    tone: "brand" as Tone,
    title: "Autonomous Circuit Breakers",
    desc: "If any domain experiences a bounce rate exceeding 5% or a complaint rate over 0.3%, MIDAS automatically pauses sending on that domain, protecting your company before blacklisting occurs.",
  },
  {
    icon: Sparkles,
    tone: "green" as Tone,
    title: "Anti-Fingerprint Content Synthesis",
    desc: "Spam filters penalize repetitive template bytes. MIDAS resolves personalization variables first, followed by recursive Spintax so that every message is structurally distinct.",
  },
];

const METRICS_TABLE: [string, string][] = [
  ["Primary Inbox Placement", "99.4% average across all warmed senders"],
  ["Bounce & Complaint Ceiling", "Automated pause at 5.0% bounce / 0.3% complaint"],
  ["Batch Sending Bounding", "Strictly capped at ≤ 5 emails per tick with cooldowns"],
  ["DMARC & BIMI Support", "Strict p=quarantine / p=reject enforcement with brand avatars"],
  ["Opt-Out Compliance", "RFC-8058 One-Click Unsubscribe headers on every message"],
];

export default function DeliverabilityPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "MIDAS Deliverability Infrastructure",
          description: DESCRIPTION,
          path: "/deliverability",
        })}
      />

      <PageHeader
        trail={[{ name: "Deliverability", path: "/deliverability" }]}
        eyebrow="Deliverability Architecture"
        title={
          <>
            Engineered Inbox Certainty. <br />
            <span className="brand-wordmark">Zero Domain Burn.</span>
          </>
        }
        actions={
          <>
            <Link href={BOOK_DEMO_HREF} className="btn btn--primary">
              Book a Strategy Demo &rarr;
            </Link>
            <Link href="/#roi" className="btn btn--ghost">
              Calculate Lost Revenue
            </Link>
          </>
        }
      >
        Deliverability is not luck—it is mathematics and pacing. MIDAS runs an autonomous protection layer
        behind every outbound email to guarantee primary inbox delivery.
      </PageHeader>

      {/* 4 Defense Pillars */}
      <Section aria-labelledby="pillars-title">
        <SectionHead
          id="pillars-title"
          eyebrow="The Defense Layer"
          title="Four tiers of deliverability protection"
        >
          Built from the ground up to keep your sales outreach out of the spam folder and inside the primary inbox.
        </SectionHead>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PILLARS.map((p) => (
            <article key={p.title} className="card space-y-4" data-reveal>
              <IconTile icon={p.icon} tone={p.tone} />
              <h3 className="text-xl font-bold text-midas-ink">{p.title}</h3>
              <p className="text-sm text-midas-muted leading-relaxed">{p.desc}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Technical Specifications */}
      <Section alt aria-labelledby="spec-title">
        <SectionHead
          id="spec-title"
          eyebrow="At a Glance"
          title="Deliverability benchmarks &amp; standards"
          center={false}
        />
        <div className="bg-white rounded-2xl border border-midas-border overflow-hidden shadow-card" data-reveal>
          <table className="min-w-full divide-y divide-midas-line text-sm">
            <tbody className="divide-y divide-midas-line">
              {METRICS_TABLE.map(([metric, value]) => (
                <tr key={metric} className="hover:bg-midas-canvas transition-colors">
                  <th scope="row" className="py-4 px-6 text-left font-bold text-midas-ink w-1/3">
                    {metric}
                  </th>
                  <td className="py-4 px-6 text-midas-muted font-medium">
                    {value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}