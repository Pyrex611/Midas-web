import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  try {
    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "space-between",
            backgroundColor: "#1F1124",
            backgroundImage: "linear-gradient(135deg, #1F1124 0%, #4A2559 100%)",
            padding: "72px",
            fontFamily: "sans-serif",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
              <svg width="52" height="52" viewBox="0 0 100 100">
                <path
                  fill="#F59E0B"
                  d="M28,20 H72 C80.8,20 88,27.2 88,36 V62 C88,70.8 80.8,78 72,78 H38 L22,90 V78 C15.4,78 10,72.6 10,66 V36 C10,27.2 17.2,20 26,20 Z"
                />
                <circle cx="36" cy="49" r="6" fill="#EF4444" />
                <circle cx="50" cy="49" r="6" fill="#10B981" />
                <circle cx="64" cy="49" r="6" fill="#3B82F6" />
              </svg>
              <span style={{ fontSize: "38px", fontWeight: 700, color: "#FFFFFF" }}>MIDAS Workspace</span>
            </div>

            <div
              style={{
                display: "flex",
                backgroundColor: "rgba(16, 185, 129, 0.16)",
                border: "1px solid rgba(52, 211, 153, 0.5)",
                borderRadius: "999px",
                padding: "8px 18px",
                color: "#6EE7B7",
                fontSize: "16px",
                fontWeight: 700,
              }}
            >
              Start Free · Zero-Setup Sandbox
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "1020px" }}>
            <div style={{ display: "flex", fontSize: "52px", fontWeight: 700, color: "#FFFFFF", lineHeight: 1.15 }}>
              Operator Control Center for Outbound &amp; Newsletters
            </div>
            <div style={{ display: "flex", fontSize: "24px", fontWeight: 400, color: "#E9D5FF", lineHeight: 1.4 }}>
              Sign in or create a free workspace to manage sending domains, multi-mailbox sequences, Town Crier Gongs, and AI reply agents.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              width: "100%",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(212, 175, 55, 0.35)",
              paddingTop: "28px",
            }}
          >
            <div style={{ display: "flex", gap: "44px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "13px", color: "#C39BC3", fontWeight: 700 }}>DELIVERABILITY</span>
                <span style={{ fontSize: "20px", color: "#FBBF24", fontWeight: 700 }}>5-Send Bounded Sweeps</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "13px", color: "#C39BC3", fontWeight: 700 }}>ESP SUPPORT</span>
                <span style={{ fontSize: "20px", color: "#FFFFFF", fontWeight: 700 }}>Mailgun · Resend · SMTP</span>
              </div>
            </div>
            <span style={{ fontSize: "20px", color: "#FBBF24", fontWeight: 700 }}>
              midas.pyrexxai.com/dashboard
            </span>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        headers: {
          "Content-Type": "image/png",
          "Cache-Control": "public, max-age=86400, s-maxage=86400",
        },
      }
    );
  } catch {
    return new Response("Failed to generate Dashboard OpenGraph image", { status: 500 });
  }
}