import Link from "next/link";
import { ArrowRight, Code, Heart, Shield, Sparkles, Target, Users } from "lucide-react";
import type { Metadata } from "next";
import IconTile, { Tone } from "@/components/ui/IconTile";
import PageHeader from "@/components/ui/PageHeader";
import { Section, SectionHead } from "@/components/ui/Section";
import { CAREER_PRINCIPLES, CAREER_TEAMS, HIRING_STEPS } from "@/lib/content/careers";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Careers — Engineering Autonomous Deliverability",
  description:
    "Join the engineering team at MIDAS. We are building the world's most resilient autonomous outbound email and deliverability infrastructure.",
  path: "/careers",
});

const TEAM_ICONS = [Code, Shield, Sparkles];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        trail={[{ name: "Careers", path: "/careers" }]}
        eyebrow="Careers at MIDAS"
        title={
          <>
            Build the Future of <br />
            <span className="brand-wordmark">Autonomous Sales Infrastructure.</span>
          </>
        }
        actions={
          <>
            <a href="#roles" className="btn btn--primary">
              View Openings &rarr;
            </a>
            <Link href="/about" className="btn btn--ghost">
              Our Technical Philosophy
            </Link>
          </>
        }
      >
        We are engineering systems that solve the hardest deliverability, distributed scheduling, and NLP
        challenges in enterprise sales growth.
      </PageHeader>

      {/* Open Roles Banner */}
      <Section id="roles" aria-labelledby="roles-title">
        <SectionHead id="roles-title" eyebrow="Open Roles" title="Current openings" center={false} />
        
        <div className="p-8 sm:p-12 bg-midas-canvas border border-midas-border rounded-3xl text-center space-y-4" data-reveal>
          <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-white text-midas-muted border border-midas-line">
            0 Active Public Openings
          </span>
          <h3 className="text-2xl font-bold text-midas-ink">Our Core Engineering Team is Currently Full</h3>
          <p className="text-sm text-midas-muted max-w-lg mx-auto leading-relaxed">
            While we are not actively hiring for open seats today, we always welcome conversations with exceptional
            distributed systems engineers, deliverability specialists, and full-stack builders.
          </p>
          <div className="pt-2">
            <a
              href={`mailto:${SITE.careersEmail}?subject=Engineering%20Talent%20Network`}
              className="btn btn--primary"
            >
              Introduce Yourself &rarr;
            </a>
          </div>
        </div>
      </Section>

      {/* Engineering Principles */}
      <Section alt aria-labelledby="principles-title">
        <SectionHead
          id="principles-title"
          eyebrow="Our Engineering Culture"
          title="Principles we build by"
          center={false}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAREER_PRINCIPLES.map((p, i) => (
            <article key={p.title} className="card space-y-3" data-reveal>
              <span className="font-mono text-sm font-bold text-midas-purple">0{i + 1}</span>
              <h3 className="text-lg font-bold text-midas-ink">{p.title}</h3>
              <p className="text-xs text-midas-muted leading-relaxed">{p.desc}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Where We Hire */}
      <Section aria-labelledby="teams-title">
        <SectionHead id="teams-title" eyebrow="Teams" title="Where we build" center={false} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CAREER_TEAMS.map((t, i) => {
            const Icon = TEAM_ICONS[i % TEAM_ICONS.length];
            return (
              <article key={t.title} className="card space-y-4" data-reveal>
                <IconTile icon={Icon} tone={i === 0 ? "violet" : i === 1 ? "green" : "gold"} />
                <h3 className="text-lg font-bold text-midas-ink">{t.title}</h3>
                <p className="text-xs text-midas-muted leading-relaxed">{t.desc}</p>
              </article>
            );
          })}
        </div>
      </Section>

      {/* Hiring Process */}
      <Section alt aria-labelledby="process-title">
        <SectionHead
          id="process-title"
          eyebrow="Interview Process"
          title="What to expect"
          center={false}
        />

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0">
          {HIRING_STEPS.map((step) => (
            <li key={step.step} className="p-5 bg-white border border-midas-border rounded-2xl shadow-card space-y-1.5" data-reveal>
              <span className="font-mono font-bold text-xs text-midas-purple">Step {step.step}</span>
              <h4 className="text-sm font-bold text-midas-ink">{step.title}</h4>
              <p className="text-xs text-midas-muted leading-relaxed">{step.desc}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}