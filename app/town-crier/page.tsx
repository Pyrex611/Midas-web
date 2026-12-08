import { Code, LayoutTemplate, Mail, Megaphone, Terminal } from "lucide-react";
import type { Metadata } from "next";
import CtaBand from "@/components/ui/CtaBand";
import IconTile, { Tone } from "@/components/ui/IconTile";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import { Section, SectionHead } from "@/components/ui/Section";
import { EMAIL_DESIGN_TEMPLATES, TOWN_CRIER_SNIPPETS } from "@/lib/content/town-crier";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";

const DESCRIPTION =
  "Town Crier is MIDAS's headless newsletter and lead-magnet engine: 1-line Shadow DOM modals with match-host theming, Cart Recovery, hosted archives, RSS 2.0, and isolated mailboxes.";

export const metadata: Metadata = buildMetadata({
  title: "Town Crier — Headless Newsletters, Signup Modals & Cart Recovery",
  description: DESCRIPTION,
  path: "/town-crier",
});

const FEATURES = [
  {
    icon: Code,
    tone: "violet" as Tone,
    title: "Shadow DOM Modals + Match-Host Palette",
    desc: "Embed an isolated signup form with 1 line of HTML using safe write-only midas_pk_ keys. Automatically samples your website's font and button colors with zero CSS bleed.",
  },
  {
    icon: Mail,
    tone: "gold" as Tone,
    title: "Dedicated Newsletter Mailboxes (community@)",
    desc: "Protect your cold outreach reputation by binding each Gong channel to an isolated brand mailbox, triggering sub-60s welcome lead-magnet emails automatically.",
  },
  {
    icon: Megaphone,
    tone: "brand" as Tone,
    title: "Signup Cart Recovery, Hosted Archives & RSS 2.0",
    desc: "Captures partial step-1 emails if visitors drop off mid-form and sends 1-click recovery links—plus publishes SEO-indexed web archives and Preference Centers (/p/:token).",
  },
  {
    icon: Terminal,
    tone: "green" as Tone,
    title: "Zero-CLI Next.js Proxy, Python SDK & MCP",
    desc: "Export a 1-line Next.js App Router proxy (@midas-aem/client/next), emit SaaS behavioral events (/api/events/track), or control Town Crier from Claude Code via MCP.",
  },
];

export default function TownCrierPage() {
  const publishableKey = process.env.NEXT_PUBLIC_MIDAS_PUBLISHABLE_KEY || "midas_pk_town_crier_showcase";

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Town Crier Newsletter & Headless Gongs Engine",
          description: DESCRIPTION,
          path: "/town-crier",
        })}
      />

      <PageHeader
        trail={[{ name: "Town Crier", path: "/town-crier" }]}
        eyebrow="Town Crier · Newsletters & Audience Capture"
        title={
          <>
            Headless Newsletters Without <br />
            <span className="brand-wordmark">Burning Your Cold Inboxes.</span>
          </>
        }
        actions={
          <>
            <button
              type="button"
              data-town-crier-modal=""
              data-key={publishableKey}
              data-gong="midas"
              data-fields="name,email,cadence"
              data-headline="Subscribe to the MIDAS Dispatch"
              data-accent="#7C3AED"
              data-button="Get Instant Access →"
              className="btn btn--primary"
            >
              Try Live Modal &rarr;
            </button>

            <a href="/dashboard/signup" className="btn btn--ghost">
              Create Your First Gong Free
            </a>
          </>
        }
      >
        Legacy newsletter tools bloat your site with iframes and force you to stitch together forms, welcome emails,
        and archives manually. Town Crier gives you 1-line Shadow DOM embeds, Cart Recovery, 4 curated email layouts,
        and isolated mailboxes out of the box.
      </PageHeader>

      {/* Plain-English "What is a Gong?" Explainer */}
      <Section flushTop className="pt-10 pb-0">
        <div className="p-5 sm:p-6 bg-midas-tint border-l-4 border-midas-purple rounded-r-2xl space-y-1.5" data-reveal>
          <span className="text-[11px] font-bold uppercase tracking-wider text-midas-purple">
            Plain-English Concept: What is a &ldquo;Gong&rdquo;?
          </span>
          <p className="text-xs sm:text-sm text-midas-ink leading-relaxed">
            In Town Crier, a <strong>Gong</strong> is simply a dedicated newsletter or lead-magnet channel (for example:
            <em> Weekly Alpha</em>, <em> Product Changelog</em>, or <em> API Waitlist</em>). Each Gong gets its own
            write-only embed key (<code>midas_pk_...</code>), optional instant welcome email, isolated{" "}
            <code>community@</code> sender, and hosted archive page (<code>/g/your-handle/slug</code>).
          </p>
        </div>
      </Section>

      {/* Core Capabilities Grid */}
      <Section aria-labelledby="features-title">
        <SectionHead
          id="features-title"
          eyebrow="Engineered for Growth Teams & Developers"
          title="Everything provisioned. Zero custom form boilerplate."
        >
          Click &ldquo;Try Live Modal&rdquo; above to experience our rate-controlled Gong subscription flow.
        </SectionHead>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURES.map((f) => (
            <article key={f.title} className="card space-y-4" data-reveal>
              <IconTile icon={f.icon} tone={f.tone} />
              <h3 className="text-xl font-bold text-midas-ink">{f.title}</h3>
              <p className="text-sm text-midas-muted leading-relaxed">{f.desc}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* 4 Newsletter Email Design Templates */}
      <Section alt aria-labelledby="templates-title">
        <SectionHead
          id="templates-title"
          eyebrow="4 Built-In Envelope Styles"
          title="Curated Email Design Envelopes"
        >
          Both Gong welcome autoresponders and broadcast issues let you select from 4 curated email envelopes, with the Card Envelope enabled by default.
        </SectionHead>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {EMAIL_DESIGN_TEMPLATES.map((tpl) => (
            <div key={tpl.id} className="card space-y-2.5" data-reveal>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded bg-midas-tint text-midas-purple border border-midas-line">
                  {tpl.id}
                </span>
                <LayoutTemplate className="w-4 h-4 text-midas-muted" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-bold text-midas-ink">{tpl.name}</h3>
              <p className="text-xs text-midas-muted leading-relaxed">{tpl.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Developer Specification Showcase */}
      <Section id="developer-docs" aria-labelledby="docs-title">
        <SectionHead
          id="docs-title"
          eyebrow="Developer Platform Specification"
          title="Zero-Config SDK, Headless Gongs & Multi-Language Tooling"
          center={false}
        />

        <div className="space-y-6" data-reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 bg-white border border-midas-border rounded-3xl shadow-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-midas-ink">1. Zero-Config Node.js / Next.js SDK</h3>
                <span className="text-[10px] font-mono font-bold bg-midas-tint px-2.5 py-1 rounded text-midas-purple border border-midas-line">
                  @midas-aem/client v1.3
                </span>
              </div>
              <p className="text-xs text-midas-muted">
                Initializes with zero parameters—automatically resolving <code>process.env.MIDAS_API_KEY</code>:
              </p>
              <pre className="p-4 bg-zinc-950 text-zinc-200 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed select-all">
                <code>{TOWN_CRIER_SNIPPETS.envAutoDetection}</code>
              </pre>
            </div>

            <div className="p-6 sm:p-8 bg-white border border-midas-border rounded-3xl shadow-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-midas-ink">2. React Drop-In Component</h3>
                <span className="text-[10px] font-mono font-bold bg-emerald-50 px-2.5 py-1 rounded text-emerald-800 border border-emerald-200">
                  @midas-aem/client/react
                </span>
              </div>
              <p className="text-xs text-midas-muted">
                Pure declarative React component using our 1-line Next.js proxy with zero CSS dependencies:
              </p>
              <pre className="p-4 bg-zinc-950 text-zinc-200 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed select-all">
                <code>{TOWN_CRIER_SNIPPETS.reactComponentSnippet}</code>
              </pre>
            </div>
          </div>

          <div className="p-6 sm:p-8 bg-white border border-midas-border rounded-3xl shadow-card space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-midas-ink">3. Universal Script Tag &amp; 1-Line Embed</h3>
              <span className="text-[10px] font-mono font-bold bg-amber-50 px-2.5 py-1 rounded text-amber-800 border border-amber-200">
                Safe midas_pk_ Key
              </span>
            </div>
            <p className="text-xs text-midas-muted">
              Add our script tag once to power modal popups with automatic host theme matching and typo protection:
            </p>
            <pre className="p-4 bg-zinc-950 text-zinc-200 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed select-all">
              <code>{TOWN_CRIER_SNIPPETS.universalScript}</code>
            </pre>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 bg-white border border-midas-border rounded-3xl shadow-card space-y-3">
              <h3 className="text-base font-bold text-midas-ink">4. Python SDK (FastAPI / LangGraph)</h3>
              <p className="text-xs text-midas-muted">
                Official synchronous and asyncio client built on <code>httpx</code>:
              </p>
              <pre className="p-4 bg-zinc-950 text-zinc-200 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed select-all">
                <code>{TOWN_CRIER_SNIPPETS.pythonSdkSnippet}</code>
              </pre>
            </div>

            <div className="p-6 sm:p-8 bg-white border border-midas-border rounded-3xl shadow-card space-y-3">
              <h3 className="text-base font-bold text-midas-ink">5. Headless Gongs REST API</h3>
              <p className="text-xs text-midas-muted">
                Fetch live stats and publish broadcast issues with your chosen <code>templateStyle</code>:
              </p>
              <pre className="p-4 bg-zinc-950 text-zinc-200 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed select-all">
                <code>{TOWN_CRIER_SNIPPETS.headlessGongsApi}</code>
              </pre>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 sm:p-8 bg-white border border-midas-border rounded-3xl shadow-card space-y-3">
              <h3 className="text-base font-bold text-midas-ink">6. Outbound Webhook Verification (HMAC-SHA256)</h3>
              <p className="text-xs text-midas-muted">
                Verify signed payloads via <code>X-Midas-Signature: t=&lt;timestamp&gt;,v1=&lt;signature&gt;</code>:
              </p>
              <pre className="p-4 bg-zinc-950 text-zinc-200 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed select-all">
                <code>{TOWN_CRIER_SNIPPETS.webhookVerification}</code>
              </pre>
            </div>

            <div className="p-6 sm:p-8 bg-white border border-midas-border rounded-3xl shadow-card space-y-3">
              <h3 className="text-base font-bold text-midas-ink">7. Headless Developer CLI</h3>
              <p className="text-xs text-midas-muted">
                Check telemetry stats, list Gong channels, or dispatch broadcasts directly from your terminal:
              </p>
              <pre className="p-4 bg-zinc-950 text-zinc-200 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed select-all">
                <code>{TOWN_CRIER_SNIPPETS.developerCli}</code>
              </pre>
            </div>
          </div>
        </div>
      </Section>

      <CtaBand
        title="Ready to launch your first newsletter Gong?"
        subtitle="Provision an isolated community@ mailbox in-place and publish your first broadcast issue in under 2 minutes—free on Scout."
      />
    </>
  );
}