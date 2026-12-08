import { Code, Globe, Shield, Sparkles, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import CalEmbed from "@/components/booking/CalEmbed";
import IconTile from "@/components/ui/IconTile";
import PageHeader from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Book a Strategy Consultation — Deliverability Audit",
  description:
    "Schedule a 15-minute consultation with our deliverability architects. Review your current sender reputation and discover how MIDAS automates your outbound revenue pipeline.",
  path: "/book-demo",
});

const EXPECT_ITEMS = [
  {
    icon: Shield,
    tone: "violet" as const,
    title: "Domain Standing & RBL Review",
    desc: "We check your existing corporate and secondary sending domains against major real-time blackhole lists (RBLs) and spam filters.",
  },
  {
    icon: Globe,
    tone: "brand" as const,
    title: "Programmatic Mailbox Mapping",
    desc: "We map an isolated mailbox rotation network scaled specifically to your monthly sales volume targets.",
  },
  {
    icon: Sparkles,
    tone: "gold" as const,
    title: "14-Day Implementation SLA",
    desc: "If we are a mutual fit, your automated outreach infrastructure will be authenticated, warmed, and live in under 14 days.",
  },
];

export default function BookDemoPage() {
  return (
    <>
      <PageHeader
        trail={[{ name: "Book Demo", path: "/book-demo" }]}
        eyebrow="15-Minute Strategy Consultation"
        title={
          <>
            Let&apos;s Modernize Your <br />
            <span className="brand-wordmark">Outbound Deliverability.</span>
          </>
        }
      >
        Choose a time for a seamless discovery session. We will audit your current inbox placement, review your volume goals,
        and demonstrate how MIDAS achieves 99.4% inbox delivery.
      </PageHeader>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: What to Expect */}
          <div className="lg:col-span-5 space-y-6" data-reveal>
            <div>
              <span className="eyebrow">Session Agenda</span>
              <h2 className="text-xl font-bold text-midas-ink">What we cover on the call:</h2>
            </div>

            <div className="space-y-4">
              {EXPECT_ITEMS.map((item) => (
                <article key={item.title} className="card space-y-2">
                  <div className="flex items-center gap-3">
                    <IconTile icon={item.icon} tone={item.tone} />
                    <h3 className="text-sm font-bold text-midas-ink">{item.title}</h3>
                  </div>
                  <p className="text-xs text-midas-muted leading-relaxed pl-13">
                    {item.desc}
                  </p>
                </article>
              ))}
            </div>

            <div className="p-5 bg-midas-tint border border-midas-border rounded-2xl space-y-1.5 text-xs text-midas-muted">
              <span className="font-bold text-midas-ink">Enterprise Guarantee:</span>
              <p>No high-pressure sales pitches. Our goal is to provide actionable deliverability intelligence for your revenue team.</p>
            </div>
          </div>

          {/* Right Column: Interactive CalEmbed Booking Component */}
          <div className="lg:col-span-7 card p-6 sm:p-8" id="schedule" data-reveal>
            <CalEmbed />
          </div>

        </div>
      </Section>
    </>
  );
}