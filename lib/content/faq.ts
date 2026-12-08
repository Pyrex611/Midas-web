export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: "Can I start using MIDAS for free without booking a call?",
    a: "Yes. Our Scout tier is free forever (2,000 emails/month, 500 leads, 1,000 newsletter subscribers, 1 domain, 2 mailboxes, and 2 Gongs) and includes Zero-Setup Sandbox testing so you can fire a live test email to your inbox in under 2 minutes.",
  },
  {
    q: "How does MIDAS achieve 99.4% primary inbox placement?",
    a: "We eliminate the signals that trigger ESP spam filters: rotating outbound sends across multiple warmed sender mailboxes, capping sweep bursts at ≤5 emails per tick with 20-second cooldowns, and resolving unique Spintax permutations so templates never share identical fingerprints.",
  },
  {
    q: "Will our primary corporate domain be at risk?",
    a: "No. MIDAS isolates outreach and newsletter broadcasts onto authenticated secondary domains and dedicated community@ senders. Your primary corporate domain stays untouched, and our circuit breaker pauses any domain automatically if bounce rates reach 5.0% or complaints hit 0.3%.",
  },
  {
    q: "What is Town Crier and what is a Gong?",
    a: "Town Crier is MIDAS's permission-based newsletter and lead-magnet engine. A Gong is a dedicated newsletter channel (e.g. Weekly Digest or Beta Waitlist) with its own write-only embed key (midas_pk_), 1-line Shadow-DOM modal, Cart Recovery, hosted archive, and isolated sending mailbox.",
  },
  {
    q: "Which email providers (ESPs) and AI models can I connect?",
    a: "You can connect Mailgun (for both cold outreach and newsletters), Resend (automatically guarded for permission-based newsletters and behavioral events), or Custom SMTP. For AI copywriting and reply triage, use MIDAS credits or bring your own OpenAI, Gemini, OpenRouter, DeepSeek, Vercel AI Gateway, or Ollama key.",
  },
  {
    q: "How does the autonomous AI reply & OOO sequence agent work?",
    a: "When a prospect replies, MIDAS classifies the intent using your Knowledge Base context. Out-of-Office messages automatically freeze follow-ups until the prospect returns; pricing objections stage tailored responses for 1-click approval or autonomous sending; unsubscribe requests purge queued steps immediately.",
  },
  {
    q: "How do developers and AI agents integrate with MIDAS?",
    a: "Use our @midas-aem/client SDK (with 1-line Next.js App Router proxy), Python SDK (midas-aem), Behavioral Events API (POST /api/events/track), HMAC-signed webhooks, or connect Claude Code and Cursor directly to our stateless Remote MCP server at POST /api/mcp.",
  },
];