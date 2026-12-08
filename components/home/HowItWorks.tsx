import { Globe, ShieldCheck, Zap } from "lucide-react";
import IconTile from "@/components/ui/IconTile";

const STEPS = [
  {
    step: "01",
    icon: Globe,
    tone: "violet" as const,
    title: "Pipeline Fills Safely (No Browser Extensions)",
    desc: "Upload B2B lead lists with automatic blocklist & email verification, capture newsletter signups via 1-line website modals, or enroll leads directly from Claude/Cursor via MCP.",
  },
  {
    step: "02",
    icon: Zap,
    tone: "gold" as const,
    title: "Human Copy Rotates Across Warmed Mailboxes",
    desc: "MIDAS eliminates AI-slop clichés, spins unique copy variations, paces sends (≤ 5/tick with 20s cooldowns), and automatically handles Out-of-Office pauses and reply drafting.",
  },
  {
    step: "03",
    icon: ShieldCheck,
    tone: "green" as const,
    title: "You Win When Buyers Are Ready",
    desc: "Cold prospects who join your newsletter pause cold outreach automatically. Cart Recovery nudges abandoned signups, and 5%-bounce circuit breakers keep every domain spotless.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 bg-white border-b border-midas-line" aria-labelledby="how-heading">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5" data-reveal>
          <span className="eyebrow">How MIDAS Works</span>
          <h2 id="how-heading" className="text-3xl sm:text-4xl font-extrabold text-midas-ink tracking-tight">
            From zero to primary-inbox pipeline in three steps.
          </h2>
          <p className="text-sm text-midas-muted">
            Built so non-technical founders launch in minutes—while developers and AI agents control everything programmatically via MCP and REST APIs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((s) => (
            <article key={s.step} className="card space-y-4" data-reveal>
              <div className="flex items-center justify-between">
                <IconTile icon={s.icon} tone={s.tone} />
                <span className="font-mono text-xs font-bold text-midas-purple bg-midas-tint px-2.5 py-1 rounded-full border border-midas-line">
                  Step {s.step}
                </span>
              </div>
              <h3 className="text-lg font-bold text-midas-ink">{s.title}</h3>
              <p className="text-xs sm:text-sm text-midas-muted leading-relaxed">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}