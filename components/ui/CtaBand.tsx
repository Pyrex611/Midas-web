import Link from "next/link";
import { BOOK_DEMO_HREF } from "@/lib/site";

export default function CtaBand({
  title = "Ready to send cold outbound and newsletters that land in Primary?",
  subtitle = "Start free on Scout (2,000 emails/month) in under 2 minutes, or book a 15-minute deliverability audit with our engineering team.",
  buttonLabel = "Start Free on Scout →",
}: {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
}) {
  return (
    <section className="section section--flush-top pt-12" aria-labelledby="cta-band-title">
      <div className="wrap">
        <div className="p-8 sm:p-14 rounded-3xl bg-gradient-to-r from-midas-tint via-white to-midas-canvas border border-midas-border text-center space-y-6 shadow-card" data-reveal>
          <h2 id="cta-band-title" className="text-3xl sm:text-4xl font-extrabold text-midas-ink tracking-tight max-w-xl mx-auto">
            {title}
          </h2>
          <p className="text-sm text-midas-muted max-w-lg mx-auto leading-relaxed">
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a href="/dashboard/signup" className="w-full sm:w-auto btn btn--primary btn--lg">
              {buttonLabel}
            </a>
            <Link href={BOOK_DEMO_HREF} className="w-full sm:w-auto btn btn--ghost btn--lg">
              Book Strategy Audit
            </Link>
          </div>
          <p className="text-[11px] text-midas-muted">
            No credit card required · Bring your own Mailgun, Resend, or SMTP · Cancel anytime.
          </p>
        </div>
      </div>
    </section>
  );
}