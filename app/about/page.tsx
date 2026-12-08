import Link from "next/link";
import { Lock, ShieldCheck, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import CtaBand from "@/components/ui/CtaBand";
import IconTile, { Tone } from "@/components/ui/IconTile";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import { Section, SectionHead } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { organizationSchema, webPageSchema } from "@/lib/schema";
import { BOOK_DEMO_HREF, CONTENT_UPDATED, SITE } from "@/lib/site";

const DESCRIPTION =
  "Learn how MIDAS was founded to solve cold email deliverability, domain burnout, and manual sales follow-up fatigue.";

export const metadata: Metadata = buildMetadata({
  title: "About Us — The Mission Behind MIDAS",
  description: DESCRIPTION,
  path: "/about",
});

const PILLARS = [
  { icon: ShieldCheck, tone: "violet" as Tone, text: "Zero domain burn through automated mailbox rotation" },
  { icon: Sparkles, tone: "gold" as Tone, text: "Anti-fingerprint content synthesis for distinct messages" },
  { icon: Lock, tone: "green" as Tone, text: "Full RFC 8058, CAN-SPAM, and CASL compliance by design" },
];

export default function AboutPage() {
  const initials = SITE.founder
    .split(" ")
    .map((n) => n[0])
    .join("");

  return (
    <>
      <JsonLd
        data={[
          organizationSchema(),
          webPageSchema({
            name: "About MIDAS",
            description: DESCRIPTION,
            path: "/about",
            dateModified: CONTENT_UPDATED,
          }),
        ]}
      />

      <PageHeader
        trail={[{ name: "About Us", path: "/about" }]}
        eyebrow="About MIDAS"
        title={
          <>
            Bridging the Gap Between <br />
            <span className="brand-wordmark">Outbound Volume &amp; Inbox Placement.</span>
          </>
        }
        actions={
          <>
            <Link href={BOOK_DEMO_HREF} className="btn btn--primary">
              Book a Strategy Demo &rarr;
            </Link>
            <Link href="/contact" className="btn btn--ghost">
              Contact Sales
            </Link>
          </>
        }
      >
        MIDAS was founded with a single mission: to eliminate the deliverability traps that silently destroy
        B2B sales pipelines. We believe that no legitimate business communication should ever land in Spam.
      </PageHeader>

      {/* Technical Philosophy */}
      <Section aria-labelledby="philosophy-title">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4" data-reveal>
            <span className="eyebrow">Our Technical Philosophy</span>
            <h2 id="philosophy-title" className="text-3xl font-extrabold text-midas-ink tracking-tight">
              An infrastructure engine, not a blast-sender tool.
            </h2>
            <p className="text-sm text-midas-muted leading-relaxed">
              Modern outbound is broken. Legacy sales tools encourage teams to send tens of thousands of identical
              emails from single inboxes, which triggers email provider alarms within days. Companies burn through
              secondary domains, waste months of pipeline, and end up with damaged reputations.
            </p>
            <p className="text-sm text-midas-muted leading-relaxed">
              We built MIDAS as an autonomous infrastructure layer. Rather than sending blasts, MIDAS distributes
              outreach across calibrated networks of warmed sender mailboxes, resolves unique Spintax variations,
              and stops sending automatically when bounce limits are approached.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-3">
            {PILLARS.map((p) => (
              <div key={p.text} className="card flex items-center gap-4" data-reveal>
                <IconTile icon={p.icon} tone={p.tone} />
                <span className="text-xs font-bold text-midas-ink">{p.text}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Leadership & Corporate Standing */}
      <Section alt aria-labelledby="leadership-title">
        <SectionHead id="leadership-title" eyebrow="Leadership" title="The team" center={false} />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="card space-y-3" data-reveal>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-700 text-white font-black text-xl flex items-center justify-center shadow-sm">
              {initials}
            </div>
            <div>
              <h3 className="text-base font-bold text-midas-ink">{SITE.founder}</h3>
              <p className="text-xs text-midas-muted">{SITE.founderTitle}</p>
            </div>
          </article>

          <article className="card md:col-span-2 space-y-3" data-reveal>
            <h3 className="text-base font-bold text-midas-ink">{SITE.legalName}</h3>
            <p className="text-xs text-midas-muted leading-relaxed">
              Delaware Incorporated. Engineering autonomous deliverability and outbound software for revenue teams worldwide.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-midas-ink pt-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                99.4% Verified Inbox Delivery
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                Multi-Sender Quota Isolation
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                Town Crier Newsletter Engine
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                Strict RFC-8058 Compliance
              </li>
            </ul>
          </article>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}