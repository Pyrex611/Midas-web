import type { Metadata } from "next";
import MidasPlayground from "@/components/playground/MidasPlayground";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import CtaBand from "@/components/ui/CtaBand";
import { buildMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";

const DESCRIPTION =
  "Try MIDAS without creating an account: build a Shadow-DOM newsletter signup modal with match-host colors or test cold email Spintax permutations and spam trigger scoring.";

export const metadata: Metadata = buildMetadata({
  title: "Interactive Playground — Shadow DOM Embed Builder & Spintax Grader",
  description: DESCRIPTION,
  path: "/playground",
});

export default function PlaygroundPage() {
  const publishableKey = process.env.NEXT_PUBLIC_MIDAS_PUBLISHABLE_KEY || "midas_pk_website_hero";

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "MIDAS Interactive Shadow DOM & Spintax Playground",
          description: DESCRIPTION,
          path: "/playground",
        })}
      />

      <PageHeader
        trail={[{ name: "Playground", path: "/playground" }]}
        eyebrow="Zero-Signup Interactive Sandbox"
        title={
          <>
            Test Shadow-DOM Embeds &amp;{" "}
            <span className="brand-wordmark">Spintax Live.</span>
          </>
        }
        actions={
          <>
            <a href="/docs/mcp-server" className="btn btn--ghost">
              Connect via MCP &rarr;
            </a>
            <a href="/dashboard/signup" className="btn btn--primary">
              Start Free (2,000 Emails/mo) &rarr;
            </a>
          </>
        }
      >
        Experiment directly in your browser with no signup required: generate encapsulated Shadow-DOM signup forms
        or test cold outreach Spintax permutations and spam-trigger scoring.
      </PageHeader>

      <Section>
        <MidasPlayground publishableKey={publishableKey} />
      </Section>

      <CtaBand />
    </>
  );
}