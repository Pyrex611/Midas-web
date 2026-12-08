"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[MIDAS-WEB-ERROR]", error);
  }, [error]);

  return (
    <section className="min-h-[70vh] grid place-items-center pt-24 pb-16">
      <div className="wrap text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
          Unexpected Application Error
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-midas-ink tracking-tight">
          Something interrupted <span className="text-rose-600">this page.</span>
        </h1>
        <p className="text-sm text-midas-muted max-w-md mx-auto leading-relaxed">
          Our engineering monitors have logged this event. Please retry the request or reach out to our team.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="btn btn--primary text-xs font-bold"
          >
            Retry Request
          </button>
          <Link href="/contact" className="btn btn--ghost text-xs font-bold">
            Contact Support
          </Link>
        </div>
      </div>
    </section>
  );
}