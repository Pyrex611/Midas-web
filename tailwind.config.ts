import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["selector", '[data-theme="dark"]'],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "-apple-system", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
      },
      colors: {
        midas: {
          bg: "#FFFFFF",
          canvas: "#FAF9FE",
          card: "#FFFFFF",
          tint: "#F5F2FF",
          border: "#E8E3F8",
          line: "#EDE9FE",
          ink: "#0B1220",
          muted: "#5B6577",
          brandBlue: "#5B9AE5",
          deepBlue: "#2563EB",
          purple: "#7C3AED",
          gold: "#F59E0B",
          goldHover: "#D97706",
          goldLight: "#FDE047",
          goldGlow: "rgba(245, 158, 11, 0.45)",
        },
      },
      boxShadow: {
        card: "0 1px 3px rgba(15, 23, 42, 0.03), 0 12px 30px -14px rgba(124, 58, 237, 0.09)",
        "card-hover": "0 16px 36px -12px rgba(124, 58, 237, 0.16)",
        "gold-touch": "0 10px 25px -8px rgba(245, 158, 11, 0.35)",
        "gold-glow": "0 0 25px -3px rgba(245, 158, 11, 0.45)",
        nav: "0 10px 30px -12px rgba(124, 58, 237, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;