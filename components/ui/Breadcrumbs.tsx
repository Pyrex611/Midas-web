import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/ui/JsonLd";
import { breadcrumbSchema } from "@/lib/schema";

export interface Crumb {
  name: string;
  path: string;
}

export default function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <>
      <JsonLd data={breadcrumbSchema(trail)} />
      <nav className="mb-4" aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-midas-muted">
          <li>
            <Link href="/" className="hover:text-midas-ink transition-colors">
              Home
            </Link>
          </li>
          {trail.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
              {i === trail.length - 1 ? (
                <span className="font-semibold text-midas-ink" aria-current="page">
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="hover:text-midas-ink transition-colors">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}