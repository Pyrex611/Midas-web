import { CheckCircle2 } from "lucide-react";

const TIERS = [
  {
    name: "Scout (Free Forever)",
    price: "$0",
    sub: "Test Sandbox sends, embed your first Gong signup form, and warm up your first domain.",
    highlight: false,
    ctaLabel: "Start Free on Scout →",
    features: [
      "2,000 emails / month",
      "500 leads · 1,000 subscribers",
      "1 domain · 2 senders · 2 Gongs",
      "25 AI credits / mo (+ BYO AI key)",
    ],
  },
  {
    name: "Chief (Pro · Founding Rate)",
    price: "$35",
    strike: "$50",
    sub: "Scale cold outbound sequences, Town Crier newsletters, and AI reply agents.",
    highlight: true,
    badge: "MOST POPULAR · SAVE 30%",
    ctaLabel: "Lock In Chief Rate →",
    features: [
      "15,000 emails / month",
      "10,000 leads · 10,000 subscribers",
      "10 domains · 25 senders · 25 Gongs",
      "Autonomous AI Auto-Reply & Custom CNAMEs",
    ],
  },
  {
    name: "Syndicate (Agency)",
    price: "$99",
    strike: "$129",
    sub: "High-volume multi-domain infrastructure for agencies and multi-product teams.",
    highlight: false,
    ctaLabel: "Scale with Syndicate →",
    features: [
      "100,000 emails / month",
      "50,000 leads · 50,000 subscribers",
      "100 domains · 250 senders · 100 Gongs",
      "2,500 AI credits / mo + 50 Knowledge Bases",
    ],
  },
];

export default function PricingPreview() {
  return (
    <section id="pricing-preview" className="py-20 bg-white border-b border-midas-line" aria-labelledby="pricing-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5" data-reveal>
          <span className="eyebrow">Transparent Infrastructure Pricing</span>
          <h2 id="pricing-heading" className="text-3xl sm:text-4xl font-extrabold text-midas-ink tracking-tight">
            Start free forever. Upgrade when your volume scales.
          </h2>
          <p className="text-sm text-midas-muted">
            Lock in Founding Operator pricing for life. Bring your own Mailgun, Resend, or SMTP keys with zero hidden per-seat markups.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TIERS.map((tier) => (
            <article
              key={tier.name}
              className={`card flex flex-col justify-between space-y-6 relative ${
                tier.highlight ? "border-amber-400 ring-2 ring-amber-400/25 shadow-gold-touch" : ""
              }`}
              data-reveal
            >
              {tier.badge && (
                <span className="absolute -top-3 right-6 px-3 py-0.5 rounded-full text-[10px] font-black tracking-wider bg-midas-ink text-amber-300 border border-amber-400/50">
                  {tier.badge}
                </span>
              )}

              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-midas-purple">{tier.name}</h3>
                <div className="flex items-baseline gap-2">
                  {tier.strike && (
                    <span className="text-lg font-bold text-midas-muted line-through">{tier.strike}</span>
                  )}
                  <span className="text-4xl font-black text-midas-ink">{tier.price}</span>
                  <span className="text-xs text-midas-muted">/month</span>
                </div>
                <p className="text-xs text-midas-muted leading-relaxed">{tier.sub}</p>

                <ul className="space-y-2 pt-3 border-t border-midas-line text-xs text-midas-ink">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="/dashboard/signup"
                className={tier.highlight ? "btn btn--primary btn--block text-xs font-bold" : "btn btn--ghost btn--block text-xs font-bold"}
              >
                {tier.ctaLabel}
              </a>
            </article>
          ))}
        </div>

        <div className="text-center">
          <a href="/pricing" className="text-xs font-bold text-midas-purple hover:underline">
            View complete plan quotas &amp; annual pricing &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}