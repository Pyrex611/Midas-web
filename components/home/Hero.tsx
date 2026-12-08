import Link from "next/link";
import { CheckCircle2, Mail, Shield, Sparkles } from "lucide-react";
import HeroBrandIcon from "@/components/home/HeroBrandIcon";
import { BOOK_DEMO_HREF } from "@/lib/site";

export default function Hero() {
  const publishableKey = process.env.NEXT_PUBLIC_MIDAS_PUBLISHABLE_KEY || "midas_pk_website_hero";

  return (
    <section className="hero-glow pt-24 pb-10 sm:pt-32 sm:pb-16 border-b border-midas-line overflow-hidden" aria-labelledby="hero-title">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Clear Keyword H1 for Both Non-Technical Teams & Developers */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-midas-border text-midas-purple text-[11px] sm:text-xs font-semibold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
              <span>AI Cold Email Software · Shadow-DOM Newsletters · Native MCP</span>
            </div>

            <div className="space-y-3">
              <h1
                id="hero-title"
                className="text-3xl sm:text-5xl lg:text-[50px] font-black tracking-tight text-midas-ink leading-[1.08]"
              >
                AI Cold Outreach &amp; Newsletters Built to{" "}
                <span className="hero-headline-gold brand-wordmark">Stay Out of Spam.</span>
              </h1>
              <p className="text-base sm:text-lg font-bold text-midas-purple">
                No code required for sales &amp; marketing teams—full MCP &amp; Shadow DOM SDK for developers.
              </p>
            </div>

            <p className="max-w-xl text-sm sm:text-base text-midas-muted font-normal leading-relaxed">
              Stop babysitting brittle browser extensions or risking your primary domain.{" "}
              <strong>MIDAS</strong> pairs <strong>automated B2B cold email warmup &amp; AI reply handling</strong> with{" "}
              <strong>Town Crier newsletters &amp; lead-magnet forms</strong>—orchestrable from our clean web dashboard or directly from Claude Code and Cursor via MCP.
            </p>

            {/* Primary Self-Serve Free Tier + Zero-Signup Playground + Optional Audit */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
              <a
                href="/dashboard/signup"
                className="w-full sm:w-auto btn btn--primary btn--lg text-center"
              >
                Start Free — 2,000 Emails/mo &rarr;
              </a>
              <Link
                href="/playground"
                className="w-full sm:w-auto btn btn--ghost btn--lg text-center"
              >
                Try Live Playground
              </Link>
              <Link
                href={BOOK_DEMO_HREF}
                className="text-xs font-bold text-midas-purple hover:underline px-2 py-2"
              >
                Book Strategy Audit &rarr;
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6 text-[11px] sm:text-xs font-semibold text-midas-muted">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                Free Forever Tier + Sandbox
              </span>
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-blue-600" aria-hidden="true" />
                BYO Mailgun, Resend or SMTP
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-purple-600" aria-hidden="true" />
                Zero Chrome Extensions Needed
              </span>
            </div>
          </div>

          {/* Right Column: Brand Icon & Live Town Crier Modal Demo */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center my-2 sm:my-0 lg:-translate-y-4">
            <HeroBrandIcon />

            <div className="w-full max-w-[340px] sm:max-w-[360px] mt-0 sm:-mt-2 p-4 rounded-2xl bg-white/95 backdrop-blur-md border border-midas-border shadow-card text-center space-y-2.5">
              <p className="text-xs font-bold text-midas-ink tracking-tight">
                Test our live 1-line Town Crier signup modal
              </p>
              <p className="text-[11px] text-midas-muted leading-snug">
                Zero iframes, zero CSS conflicts—works on Next.js, Webflow, Framer, or WordPress.
              </p>
              <button
                type="button"
                data-town-crier-modal=""
                data-key={publishableKey}
                data-gong="midas"
                data-fields="name,email,cadence"
                data-headline="Weekly Deliverability Teardowns"
                data-subheadline="Tested live with MIDAS Town Crier. Choose your cadence below."
                data-accent="#F59E0B"
                data-button="Join the Newsletter →"
                className="btn btn--primary btn--block text-xs font-bold py-2.5 h-auto sm:h-11"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Try Live Signup Modal</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}