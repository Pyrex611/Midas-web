"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      className="w-9 h-9 rounded-full border border-midas-border flex items-center justify-center hover:bg-midas-tint transition-colors text-midas-muted"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle visual theme"
    >
      <Sun className="w-4 h-4 hidden dark:block" aria-hidden="true" />
      <Moon className="w-4 h-4 block dark:hidden" aria-hidden="true" />
    </button>
  );
}