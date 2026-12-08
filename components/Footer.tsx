import Link from "next/link";
import { SITE, BOOK_DEMO_HREF } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="py-14 border-t border-midas-line bg-midas-canvas text-xs text-midas-muted" aria-label="Site Footer">
      <div className="wrap space-y-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          
          <div className="col-span-2 space-y-3">
            <Link href="/" className="flex items-center gap-3 select-none">
              <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 100 100" aria-hidden="true">
                <path fill="#F59E0B" d="M28,20 H72 C80.8,20 88,27.2 88,36 V62 C88,70.8 80.8,78 72,78 H38 L22,90 V78 C15.4,78 10,72.6 10,66 V36 C10,27.2 17.2,20 26,20 Z" />
                <circle cx="36" cy="49" r="6" fill="#EF4444" />
                <circle cx="50" cy="49" r="6" fill="#10B981" />
                <circle cx="64" cy="49" r="6" fill="#3B82F6" />
              </svg>
              <span className="font-extrabold text-base text-midas-ink tracking-tight">MIDAS</span>
            </Link>
            <p className="max-w-xs text-midas-muted leading-relaxed">
              Agent-native cold email outreach and Shadow-DOM newsletter infrastructure engineered for 99.4% primary inbox placement.
            </p>
            <p className="text-[11px] text-zinc-400">
              &copy; {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-bold text-xs uppercase text-midas-ink tracking-wider">Platform &amp; Docs</h4>
            <ul className="space-y-1.5">
              <li><Link href="/playground" className="hover:text-midas-ink transition-colors">Interactive Playground</Link></li>
              <li><a href="/architecture" className="hover:text-midas-ink transition-colors">System Architecture</a></li>
              <li><Link href="/deliverability" className="hover:text-midas-ink transition-colors">Deliverability Engine</Link></li>
              <li><a href="/deliverability-benchmarks" className="hover:text-midas-ink transition-colors">Engineering Benchmarks</a></li>
              <li><a href="/pricing" className="hover:text-midas-ink transition-colors">Pricing &amp; Plans</a></li>
              <li><a href="/docs/mcp-server" className="hover:text-midas-ink transition-colors">MCP Server Docs</a></li>
              <li><a href="/docs/shadow-dom-embeds" className="hover:text-midas-ink transition-colors">Shadow DOM Embeds</a></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-bold text-xs uppercase text-midas-ink tracking-wider">Company &amp; SDKs</h4>
            <ul className="space-y-1.5">
              <li><Link href="/about" className="hover:text-midas-ink transition-colors">About Us</Link></li>
              <li><a href="/dashboard/login" className="hover:text-midas-ink transition-colors">Operator Dashboard</a></li>
              <li><a href="https://github.com/PyrexxAI/midas-mcp" target="_blank" rel="noreferrer" className="hover:text-midas-ink transition-colors">GitHub (PyrexxAI)</a></li>
              <li><a href="https://www.npmjs.com/package/@midas-aem/client" target="_blank" rel="noreferrer" className="hover:text-midas-ink transition-colors">npm (@midas-aem/client)</a></li>
              <li><Link href="/contact" className="hover:text-midas-ink transition-colors">Contact Sales</Link></li>
              <li><Link href={BOOK_DEMO_HREF} className="hover:text-midas-ink transition-colors">Book Strategy Audit</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="font-bold text-xs uppercase text-midas-ink tracking-wider">Trust &amp; Machine Specs</h4>
            <ul className="space-y-1.5">
              <li><Link href="/privacy-policy" className="hover:text-midas-ink transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="hover:text-midas-ink transition-colors">Terms of Service</Link></li>
              <li><a href="/llms.txt" className="hover:text-midas-ink transition-colors font-mono">llms.txt</a></li>
              <li><a href="/openapi.json" className="hover:text-midas-ink transition-colors font-mono">openapi.json</a></li>
              <li><a href="/.well-known/mcp.json" className="hover:text-midas-ink transition-colors font-mono">mcp.json</a></li>
            </ul>
          </div>

        </div>

        <div className="pt-6 border-t border-midas-line flex flex-wrap items-center justify-between gap-4 text-[11px] text-midas-muted">
          <span className="font-bold text-midas-ink uppercase tracking-wider">Compare MIDAS:</span>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            <a href="/vs/ozigi" className="hover:text-midas-purple transition-colors font-semibold">vs Ozigi</a>
            <a href="/vs/instantly" className="hover:text-midas-purple transition-colors">vs Instantly</a>
            <a href="/vs/smartlead" className="hover:text-midas-purple transition-colors">vs Smartlead</a>
            <a href="/vs/lemlist" className="hover:text-midas-purple transition-colors">vs lemlist</a>
            <a href="/vs/woodpecker" className="hover:text-midas-purple transition-colors">vs Woodpecker</a>
            <a href="/vs/beehiiv" className="hover:text-midas-purple transition-colors">vs Beehiiv</a>
            <a href="/vs/mailchimp" className="hover:text-midas-purple transition-colors">vs Mailchimp</a>
            <a href="/vs/convertkit" className="hover:text-midas-purple transition-colors">vs Kit</a>
          </div>
        </div>

      </div>
    </footer>
  );
}