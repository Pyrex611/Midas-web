"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

interface NavLinkItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: "Playground", href: "/playground" },
  { label: "Architecture", href: "/architecture", isExternal: true },
  { label: "Deliverability", href: "/deliverability" },
  { label: "Newsletters", href: "/town-crier" },
  { label: "Pricing", href: "/pricing", isExternal: true },
  { label: "MCP & Docs", href: "/docs", isExternal: true },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-6xl z-50">
      <nav 
        aria-label="Main Navigation"
        className="bg-white/90 backdrop-blur-xl border border-midas-border rounded-full px-5 h-16 flex items-center justify-between shadow-nav transition-all"
      >
        <Link href="/" className="flex items-center gap-3 select-none" aria-label="MIDAS Home">
          <svg className="w-8 h-8 flex-shrink-0" viewBox="0 0 100 100" role="img" aria-hidden="true">
            <path 
              fill="#F59E0B" 
              d="M28,20 H72 C80.8,20 88,27.2 88,36 V62 C88,70.8 80.8,78 72,78 H38 L22,90 V78 C15.4,78 10,72.6 10,66 V36 C10,27.2 17.2,20 26,20 Z" 
            />
            <circle cx="36" cy="49" r="6" fill="#EF4444" />
            <circle cx="50" cy="49" r="6" fill="#10B981" />
            <circle cx="64" cy="49" r="6" fill="#3B82F6" />
          </svg>
          <span className="font-black text-lg tracking-tight brand-wordmark">MIDAS</span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-5 text-xs font-semibold text-midas-muted">
          {NAV_LINKS.map((link) =>
            link.isExternal ? (
              <a 
                key={link.href} 
                href={link.href}
                className="hover:text-midas-purple transition-colors py-1"
              >
                {link.label}
              </a>
            ) : (
              <Link 
                key={link.href} 
                href={link.href}
                className="hover:text-midas-purple transition-colors py-1"
              >
                {link.label}
              </Link>
            )
          )}
        </div>

        {/* Actions Area */}
        <div className="flex items-center gap-2.5">
          <a
            href="/dashboard/login"
            className="hidden sm:inline-flex items-center text-xs font-bold text-midas-ink hover:text-midas-purple py-2 px-3 rounded-full hover:bg-midas-tint transition-colors"
          >
            Sign In
          </a>

          <a 
            href="/dashboard/signup" 
            className="btn btn--primary text-xs font-bold shadow-sm"
          >
            Start Free &rarr;
          </a>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-midas-ink rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Modal Sheet */}
      {isOpen && (
        <div className="fixed top-20 left-3 right-3 bg-white border border-midas-border rounded-3xl p-6 shadow-2xl lg:hidden z-50 animate-in fade-in zoom-in-95 duration-150">
          <div className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) =>
              link.isExternal ? (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-bold text-midas-ink hover:text-midas-purple py-1.5 border-b border-midas-line"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-sm font-bold text-midas-ink hover:text-midas-purple py-1.5 border-b border-midas-line"
                >
                  {link.label}
                </Link>
              )
            )}
            <a
              href="/dashboard/login"
              onClick={() => setIsOpen(false)}
              className="text-sm font-bold text-midas-purple py-1.5 border-b border-midas-line"
            >
              Sign In to Dashboard
            </a>
            <a
              href="/dashboard/signup"
              onClick={() => setIsOpen(false)}
              className="btn btn--primary btn--block text-center mt-2"
            >
              Start Free (2,000 Emails/mo) &rarr;
            </a>
          </div>
        </div>
      )}
    </header>
  );
}