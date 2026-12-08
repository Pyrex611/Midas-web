"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";

const STORY_TIERS = [
  {
    num: "01",
    badgeClass: "bg-rose-50 text-rose-600",
    title: "Every email blast currently risks burning your primary sales domain.",
    body: "When sales teams send identical templates from a single inbox, Google and Microsoft spam filters detect the pattern fast. Messages land unread in Promotions or Spam, and your corporate domain reputation suffers lasting damage.",
    points: [
      { text: "✗ 64% of unpaced cold outreach misses the primary inbox", color: "text-rose-600" },
      { text: "✗ Shared blasts jeopardize team-wide email deliverability", color: "text-rose-600" },
    ],
  },
  {
    num: "02",
    badgeClass: "bg-purple-50 text-midas-purple",
    title: "MIDAS isolates volume across rotating mailboxes and separate engines.",
    body: "We separate cold B2B prospecting from permission-based newsletters. Outbound sends rotate across warmed secondary mailboxes in bounded 5-send batches with 20s cooldowns and recursive Spintax—while Town Crier newsletters run on dedicated community@ senders.",
    points: [
      { text: "✓ Sender-level daily limits & automatic +5/day warmup", color: "text-midas-purple" },
      { text: "✓ 5% bounce & 0.3% complaint auto-pause circuit breakers", color: "text-midas-purple" },
    ],
  },
  {
    num: "03",
    badgeClass: "bg-amber-50 text-amber-700",
    title: "Replies get triaged automatically so your team only works warm pipeline.",
    body: "Our Knowledge-Base grounded AI classifies incoming replies in real time. Out-of-Office responses freeze follow-ups until the prospect returns; pricing objections draft contextual replies; interested buyers move straight onto your calendar.",
    points: [
      { text: "✦ 99.4% Primary Inbox Placement", color: "text-emerald-600" },
      { text: "✦ 3.8x Higher Reply-to-Meeting Conversion", color: "text-emerald-600" },
    ],
  },
];

export default function VercelStoryNarrative() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="overview" className="py-14 bg-white" aria-labelledby="narrative-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 id="narrative-heading" className="sr-only">How MIDAS Protects Your Outreach</h2>

        <div className="story-group space-y-3.5 text-left">
          {STORY_TIERS.map((tier, idx) => {
            const isOpen = openIndex === idx;
            return (
              <article
                key={tier.num}
                data-open={isOpen ? "true" : "false"}
                onMouseEnter={() => setOpenIndex(idx)}
                className="story-card p-5 bg-white border border-midas-border rounded-2xl shadow-card"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex items-center justify-between gap-4 text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3.5">
                    <span className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center flex-shrink-0 ${tier.badgeClass}`}>
                      {tier.num}
                    </span>
                    <span className="text-sm sm:text-base font-bold text-midas-ink">
                      {tier.title}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-midas-purple flex items-center gap-1 flex-shrink-0">
                    {isOpen ? "Open" : "Read"}
                    <ArrowDownRight
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}
                      aria-hidden="true"
                    />
                  </span>
                </button>

                <div className="story-drawer" data-open={isOpen ? "true" : "false"}>
                  <div className="overflow-hidden">
                    <div className="pt-3 border-t border-midas-line mt-3 text-xs sm:text-sm text-midas-muted leading-relaxed space-y-2">
                      <p>{tier.body}</p>
                      <div className="flex flex-wrap gap-4 text-xs font-semibold pt-1">
                        {tier.points.map((pt) => (
                          <span key={pt.text} className={pt.color}>
                            {pt.text}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}