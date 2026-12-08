import type { ReactNode } from "react";
import Breadcrumbs, { Crumb } from "@/components/ui/Breadcrumbs";

export interface PageHeaderProps {
  trail: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
}

export default function PageHeader({ trail, eyebrow, title, children, actions }: PageHeaderProps) {
  return (
    <header className="pt-32 pb-14 border-b border-midas-line bg-gradient-to-b from-midas-tint/40 via-white to-white">
      <div className="wrap">
        <Breadcrumbs trail={trail} />
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="text-3xl sm:text-5xl font-black text-midas-ink tracking-tight leading-tight max-w-3xl">
          {title}
        </h1>
        {children && <p className="mt-4 text-base sm:text-lg text-midas-muted max-w-2xl leading-relaxed">{children}</p>}
        {actions && <div className="mt-6 flex flex-wrap items-center gap-3.5">{actions}</div>}
      </div>
    </header>
  );
}