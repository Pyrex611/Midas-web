"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "midas-cookie-consent";

export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY)) return;
    } catch {
      return;
    }
    const timer = setTimeout(() => setShow(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  const handleChoice = (decision: "accepted" | "declined") => {
    try {
      localStorage.setItem(STORAGE_KEY, decision);
    } catch {
      // Ignore private mode storage restrictions
    }
    setShow(false);
  };

  if (!show) return null;

  return (
    <aside 
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-50 p-4 rounded-2xl bg-white border border-midas-border shadow-2xl transition-all animate-in slide-in-from-bottom-4"
      aria-label="Cookie consent banner"
    >
      <div className="space-y-2 text-xs">
        <h4 className="font-bold text-midas-ink">Deliverability Data &amp; Privacy</h4>
        <p className="text-midas-muted leading-relaxed">
          We use strictly necessary cookies to ensure telemetry accuracy and security. Read our{" "}
          <Link href="/privacy-policy" className="text-midas-purple font-semibold hover:underline">
            Privacy Policy
          </Link>{" "}
          to review our compliance commitments.
        </p>
        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={() => handleChoice("declined")}
            className="px-3 py-1.5 text-midas-muted hover:text-midas-ink font-semibold rounded-lg"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => handleChoice("accepted")}
            className="btn btn--primary px-4 py-1.5 text-xs font-bold"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
}