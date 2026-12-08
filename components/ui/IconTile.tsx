import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type Tone = "brand" | "violet" | "green" | "gold";

export default function IconTile({
  icon: Icon,
  tone = "violet",
  className,
}: {
  icon: LucideIcon;
  tone?: Tone;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "icon-tile",
        tone === "brand" && "icon-tile--brand",
        tone === "violet" && "icon-tile--violet",
        tone === "green" && "icon-tile--green",
        tone === "gold" && "icon-tile--gold",
        className
      )}
      aria-hidden="true"
    >
      <Icon className="w-5 h-5" strokeWidth={1.75} />
    </div>
  );
}