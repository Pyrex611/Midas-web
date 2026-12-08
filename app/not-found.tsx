import Link from "next/link";
import { BOOK_DEMO_HREF } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] grid place-items-center pt-24 pb-16">
      <div className="wrap text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
          404 Page Not Found
        </span>
        <h1 className="text-4xl sm:text-5xl font-black text-midas-ink tracking-tight">
          This page <span className="brand-wordmark">does not exist.</span>
        </h1>
        <p className="text-sm text-midas-muted max-w-md mx-auto leading-relaxed">
          The deliverability route or resource you are looking for has been relocated or expired.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn btn--primary text-xs font-bold">
            Return to Home &rarr;
          </Link>
          <Link href={BOOK_DEMO_HREF} className="btn btn--ghost text-xs font-bold">
            Book Deliverability Consultation
          </Link>
        </div>
      </div>
    </section>
  );
}