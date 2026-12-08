"use client";

import { useState } from "react";
import Link from "next/link";
import { BOOK_DEMO_HREF } from "@/lib/site";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function ROICalculator() {
  const [volume, setVolume] = useState(25000);
  const [spamRate, setSpamRate] = useState(35);
  const [dealValue, setDealValue] = useState(4500);

  const rescuedPerMonth = Math.round(volume * (spamRate / 100));
  const extraDealsAnnual = rescuedPerMonth * 0.004 * 0.12 * 12;
  const annualRecovered = Math.round(extraDealsAnnual * dealValue);

  return (
    <section id="roi" className="py-20 bg-midas-canvas border-y border-midas-line" aria-labelledby="roi-heading">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="p-8 sm:p-12 rounded-3xl bg-white border border-midas-border shadow-card space-y-8" data-reveal>
          
          <div className="space-y-1">
            <span className="eyebrow">Lost Revenue Calculator</span>
            <h2 id="roi-heading" className="text-2xl sm:text-3xl font-extrabold text-midas-ink tracking-tight">
              How much pipeline is currently trapped in spam?
            </h2>
            <p className="text-xs sm:text-sm text-midas-muted">
              Estimate the annual contract value recovered by rescuing missed inbox placements across your outbound campaigns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
            
            {/* Sliders Input Column */}
            <div className="space-y-6 text-xs">
              <div className="space-y-2">
                <div className="flex justify-between font-bold">
                  <label htmlFor="volume-slider" className="text-midas-muted">Monthly Cold Outreach Volume:</label>
                  <output htmlFor="volume-slider" className="text-midas-purple font-mono text-sm">
                    {formatNumber(volume)} emails
                  </output>
                </div>
                <input 
                  id="volume-slider" 
                  type="range" 
                  min={5000} 
                  max={150000} 
                  step={5000} 
                  value={volume} 
                  onChange={(e) => setVolume(Number(e.target.value))}
                  style={{ "--fill": `${((volume - 5000) / (150000 - 5000)) * 100}%` } as React.CSSProperties}
                  className="range"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between font-bold">
                  <label htmlFor="spam-slider" className="text-midas-muted">Emails Landing in Spam / Promotions:</label>
                  <output htmlFor="spam-slider" className="text-rose-600 font-mono text-sm">
                    {spamRate}%
                  </output>
                </div>
                <input 
                  id="spam-slider" 
                  type="range" 
                  min={5} 
                  max={65} 
                  step={1} 
                  value={spamRate} 
                  onChange={(e) => setSpamRate(Number(e.target.value))}
                  style={{ "--fill": `${((spamRate - 5) / (65 - 5)) * 100}%` } as React.CSSProperties}
                  className="range"
                />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between font-bold">
                  <label htmlFor="deal-slider" className="text-midas-muted">Average Deal / Contract Value:</label>
                  <output htmlFor="deal-slider" className="text-emerald-600 font-mono text-sm">
                    {formatCurrency(dealValue)}
                  </output>
                </div>
                <input 
                  id="deal-slider" 
                  type="range" 
                  min={1000} 
                  max={25000} 
                  step={500} 
                  value={dealValue} 
                  onChange={(e) => setDealValue(Number(e.target.value))}
                  style={{ "--fill": `${((dealValue - 1000) / (25000 - 1000)) * 100}%` } as React.CSSProperties}
                  className="range"
                />
              </div>
            </div>

            {/* Calculated Output Card */}
            <div className="p-8 rounded-2xl bg-midas-tint border border-midas-border text-center space-y-4 shadow-sm" aria-live="polite">
              <span className="text-[11px] uppercase tracking-wider font-bold text-midas-purple">
                Estimated Annual Pipeline Recovered
              </span>
              <div className="text-4xl sm:text-5xl font-black text-amber-600 tracking-tight font-mono">
                {formatCurrency(annualRecovered)}
              </div>
              <p className="text-xs text-midas-muted max-w-xs mx-auto leading-relaxed">
                Rescuing <strong className="text-midas-ink">{formatNumber(rescuedPerMonth)}</strong> emails/month from spam folders.{" "}
                <span className="block mt-1 text-[11px] opacity-80">
                  Assumes conservative 0.4% reply-to-meeting rate &amp; 12% close rate.
                </span>
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <a href="/dashboard/signup" className="btn btn--primary btn--block text-xs font-bold text-center">
                  Start Free to Protect Deliverability &rarr;
                </a>
                <Link href={BOOK_DEMO_HREF} className="text-xs font-bold text-midas-purple hover:underline">
                  Or book a 15-min Deliverability Audit
                </Link>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}