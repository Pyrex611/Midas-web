"use client";

import { useState } from "react";
import { CheckCircle2, Code, Copy, Sparkles } from "lucide-react";

const SAMPLE_TOOLS = [
  {
    name: "midas_create_gong_channel",
    hint: "readOnly: false · destructive: false",
    args: { name: "Weekly Product Alpha", slug: "weekly-alpha", cadence: "weekly", welcomeEmailEnabled: true },
  },
  {
    name: "midas_get_campaign_health",
    hint: "readOnly: true · destructive: false",
    args: { campaignId: "cm2_outbound_q1" },
  },
  {
    name: "midas_track_event",
    hint: "readOnly: false · idempotent: true",
    args: { email: "alex@acme.com", eventName: "trial.expiring", idempotencyKey: "trial_u88", properties: { daysLeft: 3 } },
  },
];

export default function McpToolInspector() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [liveTools, setLiveTools] = useState<any[] | null>(null);
  const [probing, setProbing] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeSample = SAMPLE_TOOLS[selectedIdx];

  const mcpConfigJson = `{
  "mcpServers": {
    "midas": {
      "command": "npx",
      "args": ["-y", "@midas-aem/client", "mcp"],
      "env": {
        "MIDAS_API_KEY": "midas_live_YOUR_SECRET_KEY",
        "MIDAS_BASE_URL": "https://midas.pyrexxai.com"
      }
    }
  }
}`;

  const rpcPreview = JSON.stringify(
    {
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: {
        name: activeSample.name,
        arguments: activeSample.args,
      },
    },
    null,
    2
  );

  const probeLiveMcp = async () => {
    setProbing(true);
    try {
      const res = await fetch("/api/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
      });
      const data = await res.json();
      if (Array.isArray(data?.result?.tools)) {
        setLiveTools(data.result.tools);
      }
    } catch {} finally {
      setProbing(false);
    }
  };

  const copyConfig = async () => {
    try {
      await navigator.clipboard.writeText(mcpConfigJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-5 card space-y-4 text-xs">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-midas-ink">MCP 2025-06-18 Tool Inspector</h2>
          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
            Zero Browser Extension
          </span>
        </div>
        <p className="text-midas-muted leading-relaxed">
          Unlike dashboard-only tools or fragile browser scrapers, Claude Code and Cursor can inspect and drive MIDAS natively via <code>POST /api/mcp</code>.
        </p>

        <div className="space-y-1.5">
          <span className="text-[10px] font-bold uppercase text-midas-muted block">Preview Tool Call</span>
          {SAMPLE_TOOLS.map((t, idx) => (
            <button
              key={t.name}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`w-full text-left p-2.5 rounded-xl border transition-all ${
                selectedIdx === idx
                  ? "bg-midas-tint border-midas-purple font-bold text-midas-ink"
                  : "bg-midas-canvas border-midas-line text-midas-muted hover:text-midas-ink"
              }`}
            >
              <code className="block font-mono text-xs text-midas-purple">{t.name}</code>
              <span className="text-[10px] font-mono opacity-80">{t.hint}</span>
            </button>
          ))}
        </div>

        <button type="button" onClick={probeLiveMcp} disabled={probing} className="btn btn--primary btn--block text-xs font-bold">
          <Sparkles className="w-4 h-4" />
          <span>{probing ? "Probing Live /api/mcp..." : "Probe Live tools/list Endpoint"}</span>
        </button>

        {liveTools && (
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 space-y-1">
            <div className="flex items-center gap-1.5 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Live Server Returned {liveTools.length} Annotated Tools</span>
            </div>
            <p className="text-[11px] font-mono truncate">
              {liveTools.map((t) => t.name).join(" · ")}
            </p>
          </div>
        )}
      </div>

      <div className="lg:col-span-7 space-y-4">
        <div className="rounded-2xl border border-midas-border bg-zinc-950 overflow-hidden shadow-card">
          <div className="flex items-center justify-between px-4 py-2.5 bg-zinc-900 border-b border-zinc-800 text-xs text-zinc-300 font-mono">
            <span className="flex items-center gap-2">
              <Code className="w-3.5 h-3.5 text-amber-400" />
              <span>.mcp.json (Claude Code / Cursor)</span>
            </span>
            <button
              type="button"
              onClick={copyConfig}
              className="px-3 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-white font-bold flex items-center gap-1.5"
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
          <pre className="p-4 text-zinc-200 font-mono text-xs overflow-x-auto leading-relaxed">
            <code>{mcpConfigJson}</code>
          </pre>
        </div>

        <div className="rounded-2xl border border-midas-border bg-zinc-950 overflow-hidden shadow-card">
          <div className="px-4 py-2 bg-zinc-900 border-b border-zinc-800 text-xs text-zinc-300 font-mono">
            JSON-RPC 2.0 Request Payload
          </div>
          <pre className="p-4 text-amber-200 font-mono text-xs overflow-x-auto leading-relaxed">
            <code>{rpcPreview}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}