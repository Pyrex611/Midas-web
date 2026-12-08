import Link from "next/link";
import { Globe, Sparkles, MessageSquare, Megaphone } from "lucide-react";
import IconTile from "@/components/ui/IconTile";

export default function BentoGrid() {
  return (
    <section id="features" className="py-20 bg-white" aria-labelledby="bento-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="eyebrow">Built for Revenue Teams &amp; AI Agents</span>
          <h2 id="bento-heading" className="text-3xl sm:text-4xl font-extrabold text-midas-ink tracking-tight">
            Cold email automation, newsletters &amp; MCP orchestration in one stack.
          </h2>
          <p className="text-sm text-midas-muted">
            Run outbound sequences from the visual dashboard or delegate campaigns, lead enrichment, and broadcasts to Claude and Cursor via MCP.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <article className="feature-card md:col-span-2 space-y-4">
            <IconTile icon={Globe} tone="violet" />
            <h3 className="text-xl font-bold text-midas-ink">
              Automated Email Warmup &amp; Multi-Mailbox Rotation
            </h3>
            <p className="text-sm text-midas-muted leading-relaxed">
              Connect Mailgun, Resend, or Custom SMTP accounts in minutes. MIDAS balances sends across warmed mailboxes with 20-second cooldowns, recipient timezone scheduling, and strict atomic daily limits—protecting your reputation automatically.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 text-xs font-semibold text-midas-ink">
              <div className="p-3 bg-midas-canvas rounded-xl border border-midas-line">
                <span className="text-[10px] uppercase text-midas-muted block font-mono">Warmup Pacing</span>
                +5 Emails Daily (Capped Safe)
              </div>
              <div className="p-3 bg-midas-canvas rounded-xl border border-midas-line">
                <span className="text-[10px] uppercase text-midas-muted block font-mono">Sweep Pacing</span>
                ≤ 5 Sends / Tick · 20s Cooldown
              </div>
              <div className="p-3 bg-midas-canvas rounded-xl border border-midas-line">
                <span className="text-[10px] uppercase text-midas-muted block font-mono">Circuit Breaker</span>
                Auto-Pause at ≥ 5% Bounce
              </div>
            </div>
          </article>

          <article className="feature-card space-y-4">
            <IconTile icon={Sparkles} tone="gold" />
            <h3 className="text-xl font-bold text-midas-ink">
              Anti-Slop Copywriter &amp; Knowledge Base
            </h3>
            <p className="text-sm text-midas-muted leading-relaxed">
              Ground AI outreach in your company PDFs and URLs, eliminate generic AI-slop clichés, and audit spam triggers + live links before any email leaves your queue.
            </p>
          </article>

          <article className="feature-card space-y-4">
            <IconTile icon={MessageSquare} tone="brand" />
            <h3 className="text-xl font-bold text-midas-ink">
              AI Reply Assistant &amp; Native MCP Server
            </h3>
            <p className="text-sm text-midas-muted leading-relaxed">
              Out-of-Office replies pause follow-ups until return dates; objections stage tailored drafts; external AI agents orchestrate MIDAS via annotated MCP 2025-06-18 tools.
            </p>
          </article>

          <article className="feature-card md:col-span-2 space-y-4">
            <IconTile icon={Megaphone} tone="green" />
            <h3 className="text-xl font-bold text-midas-ink">
              Town Crier: Shadow-DOM Newsletters, Lead Magnets &amp; Cart Recovery
            </h3>
            <p className="text-sm text-midas-muted leading-relaxed">
              Create newsletter channels (&ldquo;Gongs&rdquo;) with 1-line signup modals that inherit your site&apos;s design without iframes or CSS clashes. Automatically deliver lead magnets in under 60 seconds, recover abandoned signups, and publish SEO web archives + RSS 2.0.
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              <Link href="/playground" className="px-3.5 py-1.5 rounded-lg bg-midas-canvas border border-midas-line text-midas-purple font-semibold hover:border-midas-purple transition-colors">
                Try Free Playground &rarr;
              </Link>
              <a href="/architecture" className="px-3.5 py-1.5 rounded-lg bg-white border border-midas-line text-midas-ink font-semibold hover:border-midas-purple transition-colors">
                Read System Architecture &rarr;
              </a>
              <a href="/docs/mcp-server" className="px-3.5 py-1.5 rounded-lg bg-white border border-midas-line text-midas-ink font-semibold hover:border-midas-purple transition-colors">
                Connect MCP Server &rarr;
              </a>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}