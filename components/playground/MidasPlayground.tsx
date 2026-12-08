"use client";

import { useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Code, Copy, Sparkles } from "lucide-react";
import McpToolInspector from "@/components/playground/McpToolInspector";

const AI_SLOP_REPLACEMENTS: Array<[RegExp, string, string]> = [
  [/\bi hope this (email )?finds you well\b/gi, "I hope this finds you well", "Skip straight to a 1-line observation"],
  [/\bdelve into\b/gi, "delve into", "dig into"],
  [/\bgame[- ]changer\b/gi, "game-changer", "measurable lift"],
  [/\bseamlessly\b/gi, "seamlessly", "without manual setup"],
  [/\bsynergy\b/gi, "synergy", "shared pipeline impact"],
  [/\brevolutionary\b/gi, "revolutionary", "purpose-built"],
];

const SPAM_LEXICON = [
  "100% free",
  "act now",
  "cash bonus",
  "click here",
  "free trial",
  "guaranteed",
  "instant",
  "no obligation",
  "no risk",
  "order now",
  "risk free",
  "urgent",
];

function countSpintaxPermutations(text: string): number {
  const regex = /\{([^{}]+?\|[^{}]+?)\}/g;
  let match: RegExpExecArray | null;
  let total = 1;
  let count = 0;
  while ((match = regex.exec(text)) !== null) {
    const opts = match[1].split("|").filter(Boolean);
    if (opts.length > 0) {
      total *= opts.length;
      count++;
    }
    if (count > 20) break;
  }
  return total;
}

function spinOnce(text: string): string {
  const regex = /\{([^{}]+?\|[^{}]+?)\}/g;
  let out = text
    .replace(/\{\{firstName\|([^}]+)\}\}/gi, "Sarah")
    .replace(/\{\{firstName\}\}/gi, "Sarah")
    .replace(/\{\{name\|([^}]+)\}\}/gi, "Sarah Chen")
    .replace(/\{\{name\}\}/gi, "Sarah Chen")
    .replace(/\{\{company\|([^}]+)\}\}/gi, "Acme Robotics")
    .replace(/\{\{company\}\}/gi, "Acme Robotics");

  let guard = 0;
  while (regex.test(out) && guard < 30) {
    out = out.replace(regex, (_, choices: string) => {
      const arr = choices.split("|");
      return arr[Math.floor(Math.random() * arr.length)] || "";
    });
    guard++;
  }
  return out;
}

export default function MidasPlayground({ publishableKey }: { publishableKey: string }) {
  const [activeTab, setActiveTab] = useState<"shadow" | "spintax" | "mcp">("shadow");

  // Tab 1: Shadow DOM Builder State
  const [gongSlug, setGongSlug] = useState("midas");
  const [themeMode, setThemeMode] = useState<"match-host" | "custom">("match-host");
  const [accent, setAccent] = useState("#4A2559");
  const [headline, setHeadline] = useState("Join Weekly Deliverability Teardowns");
  const [progressiveSteps, setProgressiveSteps] = useState(true);
  const [simulateAggressiveHostCss, setSimulateAggressiveHostCss] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Tab 2: Cold Email Anti-Slop + Spintax State
  const [subject, setSubject] = useState("{Quick question|Idea} for {{firstName|there}} at {{company}}");
  const [body, setBody] = useState(
    "{Hi|Hey|Hello} {{firstName|there}},\n\nI hope this finds you well. Wanted to delve into how {{company|your company}} can seamlessly fix cold email bounce rates.\n\n{Worth sharing how|Open to seeing how} we isolate cold domains and stop 5% bounce spikes?\n\nBest,\nAlex"
  );
  const [spins, setSpins] = useState<Array<{ subject: string; body: string }>>([]);

  const embedSnippet = `<script src="https://midas.pyrexxai.com/api/public/town-crier/widget.js" async></script>

<button
  data-town-crier-modal
  data-key="${publishableKey}"
  data-gong="${gongSlug}"
  data-theme-mode="${themeMode}"
  data-accent="${accent}"
  data-progressive-steps="${progressiveSteps}"
  data-headline="${headline}"
  data-fields="email,name,cadence">
  Subscribe
</button>`;

  const spintaxReport = useMemo(() => {
    const combined = `${subject}\n${body}`;
    const permutations = countSpintaxPermutations(combined);
    const lower = combined.toLowerCase();
    const triggers = SPAM_LEXICON.filter((phrase) => lower.includes(phrase));
    const slopHits = AI_SLOP_REPLACEMENTS.filter(([rx]) => {
      rx.lastIndex = 0;
      return rx.test(combined);
    }).map(([, found, replacement]) => ({ found, replacement }));

    const wordCount = body.trim().split(/\s+/).filter(Boolean).length;
    let score = 100;
    if (triggers.length > 0) score -= Math.min(40, triggers.length * 12);
    if (slopHits.length > 0) score -= Math.min(24, slopHits.length * 8);
    if (permutations === 1) score -= 12;
    else if (permutations < 6) score -= 5;
    if (subject.length > 60) score -= 5;
    if (wordCount > 85) score -= 8;
    return { permutations, triggers, slopHits, wordCount, score: Math.max(0, score) };
  }, [subject, body]);

  const copySnippet = async (val: string, id: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {}
  };

  const openLiveShadowModal = () => {
    const tc = (window as any).TownCrier;
    if (tc?.openModal) {
      tc.openModal({
        apiKey: publishableKey,
        gongId: gongSlug,
        themeMode,
        accent,
        headline,
        progressiveSteps,
        fields: ["email", "name", "cadence"],
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1.5 bg-midas-tint border border-midas-border rounded-2xl max-w-2xl">
        <button
          type="button"
          onClick={() => setActiveTab("shadow")}
          className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all ${
            activeTab === "shadow" ? "bg-midas-ink text-white shadow-sm" : "text-midas-muted hover:text-midas-ink"
          }`}
        >
          1. Shadow-DOM Embed Builder
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("spintax")}
          className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all ${
            activeTab === "spintax" ? "bg-midas-ink text-white shadow-sm" : "text-midas-muted hover:text-midas-ink"
          }`}
        >
          2. AI-Slop &amp; Spam Blocker
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("mcp")}
          className={`flex-1 py-2 px-4 rounded-xl text-xs font-bold transition-all ${
            activeTab === "mcp" ? "bg-midas-ink text-white shadow-sm" : "text-midas-muted hover:text-midas-ink"
          }`}
        >
          3. MCP 2025-06-18 Inspector
        </button>
      </div>

      {activeTab === "shadow" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 card space-y-4 text-xs">
            <h2 className="text-base font-bold text-midas-ink">Customize Encapsulated Modal</h2>
            <div>
              <label className="block text-[10px] font-bold uppercase text-midas-muted mb-1">Gong Channel Slug</label>
              <input
                type="text"
                value={gongSlug}
                onChange={(e) => setGongSlug(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, "-"))}
                className="w-full px-3 py-2 bg-midas-canvas border border-midas-line rounded-xl font-mono font-bold"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-midas-muted mb-1">Headline</label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="w-full px-3 py-2 bg-midas-canvas border border-midas-line rounded-xl"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase text-midas-muted mb-1">Palette Mode</label>
                <select
                  value={themeMode}
                  onChange={(e) => setThemeMode(e.target.value as any)}
                  className="w-full px-3 py-2 bg-midas-canvas border border-midas-line rounded-xl font-bold"
                >
                  <option value="match-host">Match Host App</option>
                  <option value="custom">Custom Color</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase text-midas-muted mb-1">Accent Color</label>
                <div className="flex items-center gap-2">
                  <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} className="w-8 h-8 rounded cursor-pointer" />
                  <input
                    type="text"
                    value={accent}
                    onChange={(e) => setAccent(e.target.value)}
                    className="w-full px-2 py-1.5 bg-midas-canvas border border-midas-line rounded-lg font-mono"
                  />
                </div>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer font-semibold text-midas-ink pt-1">
              <input type="checkbox" checked={progressiveSteps} onChange={(e) => setProgressiveSteps(e.target.checked)} className="rounded" />
              <span>2-Step Email-First (Cart Recovery Optimal)</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer font-semibold text-midas-purple">
              <input type="checkbox" checked={simulateAggressiveHostCss} onChange={(e) => setSimulateAggressiveHostCss(e.target.checked)} className="rounded" />
              <span>Simulate Host CSS Clash (Prove Zero CSS Bleed)</span>
            </label>

            <button
              type="button"
              onClick={openLiveShadowModal}
              style={simulateAggressiveHostCss ? { backgroundColor: "#DC2626", borderRadius: "0px", fontFamily: "Comic Sans MS, cursive" } : undefined}
              className="btn btn--primary btn--block text-xs font-bold"
            >
              <Sparkles className="w-4 h-4" />
              <span>Launch Live Shadow-DOM Modal</span>
            </button>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <div className="rounded-2xl border border-midas-border bg-zinc-950 overflow-hidden shadow-card">
              <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900 border-b border-zinc-800 text-xs text-zinc-300 font-mono">
                <span className="flex items-center gap-2">
                  <Code className="w-3.5 h-3.5 text-amber-400" />
                  <span>embed-snippet.html (Zero CSS Conflicts)</span>
                </span>
                <button
                  type="button"
                  onClick={() => copySnippet(embedSnippet, "embed")}
                  className="px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-bold flex items-center gap-1.5"
                >
                  {copiedId === "embed" ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === "embed" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <pre className="p-4 text-zinc-200 font-mono text-xs overflow-x-auto leading-relaxed select-all">
                <code>{embedSnippet}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      {activeTab === "spintax" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 card space-y-4 text-xs">
            <h2 className="text-base font-bold text-midas-ink">Cold Email AI-Slop, Spintax &amp; Spam Analyzer</h2>
            <div>
              <label className="block text-[10px] font-bold uppercase text-midas-muted mb-1">Subject Template</label>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2 bg-midas-canvas border border-midas-line rounded-xl font-mono"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-midas-muted mb-1">Body Template (Variable + Spintax)</label>
              <textarea
                rows={7}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className="w-full p-3.5 bg-midas-canvas border border-midas-line rounded-xl font-mono"
              />
            </div>
            <button
              type="button"
              onClick={() => setSpins([0, 1, 2].map(() => ({ subject: spinOnce(subject), body: spinOnce(body) })))}
              className="btn btn--primary text-xs font-bold"
            >
              <Sparkles className="w-4 h-4" />
              <span>Spin 3 Distinct Permutations</span>
            </button>

            {spins.length > 0 && (
              <div className="space-y-2.5 pt-3 border-t border-midas-line">
                {spins.map((s, idx) => (
                  <div key={idx} className="p-3 bg-midas-canvas border border-midas-line rounded-xl space-y-1">
                    <p className="font-bold text-midas-ink">#{idx + 1}: {s.subject}</p>
                    <p className="text-[11px] text-midas-muted whitespace-pre-wrap">{s.body}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 card space-y-4 text-xs">
            <h3 className="text-base font-bold text-midas-ink">Live Deliverability &amp; Human-Tone Audit</h3>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="p-3 bg-midas-canvas border border-midas-line rounded-xl">
                <span className="text-[10px] uppercase text-midas-muted block font-bold">Score</span>
                <strong className={`text-xl font-black ${spintaxReport.score >= 85 ? "text-emerald-600" : "text-amber-600"}`}>
                  {spintaxReport.score}/100
                </strong>
              </div>
              <div className="p-3 bg-midas-canvas border border-midas-line rounded-xl">
                <span className="text-[10px] uppercase text-midas-muted block font-bold">Permutations</span>
                <strong className="text-xl font-black text-midas-purple">{spintaxReport.permutations}×</strong>
              </div>
              <div className="p-3 bg-midas-canvas border border-midas-line rounded-xl">
                <span className="text-[10px] uppercase text-midas-muted block font-bold">Words</span>
                <strong className={`text-xl font-black ${spintaxReport.wordCount <= 85 ? "text-emerald-600" : "text-amber-600"}`}>
                  {spintaxReport.wordCount}
                </strong>
              </div>
            </div>

            {spintaxReport.slopHits.length > 0 && (
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 space-y-1.5">
                <span className="font-bold block">AI-Slop Clichés Flagged:</span>
                {spintaxReport.slopHits.map((hit) => (
                  <p key={hit.found} className="font-mono text-[11px]">
                    <span className="line-through text-rose-700">{hit.found}</span> &rarr;{" "}
                    <strong className="text-emerald-800">{hit.replacement}</strong>
                  </p>
                ))}
              </div>
            )}

            {spintaxReport.triggers.length > 0 ? (
              <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 space-y-1">
                <div className="flex items-center gap-1.5 font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Spam Lexicon Triggers:</span>
                </div>
                <p className="font-mono text-[11px]">{spintaxReport.triggers.join(", ")}</p>
              </div>
            ) : (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 flex items-center gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Zero high-risk spam lexicon triggers found.</span>
              </div>
            )}

            <a href="/dashboard/signup" className="btn btn--ghost btn--block text-xs font-bold">
              Run Full HTTP Link-Check &amp; Send Free &rarr;
            </a>
          </div>
        </div>
      )}

      {activeTab === "mcp" && <McpToolInspector />}
    </div>
  );
}