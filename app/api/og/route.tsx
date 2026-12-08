import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const title =
      searchParams.get("title") || "Autonomous Email Deliverability & Newsletter Infrastructure";
    const subtitle =
      searchParams.get("subtitle") || "Everything your campaign touches turns into booked revenue.";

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
            backgroundImage: "linear-gradient(135deg, #1F1124 0%, #33183E 60%, #4A2559 100%)",
            padding: "72px",
            fontFamily: "sans-serif",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <svg width="48" height="48" viewBox="0 0 100 100">
              <path
                fill="#F59E0B"
                d="M28,20 H72 C80.8,20 88,27.2 88,36 V62 C88,70.8 80.8,78 72,78 H38 L22,90 V78 C15.4,78 10,72.6 10,66 V36 C10,27.2 17.2,20 26,20 Z"
              />
              <circle cx="36" cy="49" r="6" fill="#EF4444" />
              <circle cx="50" cy="49" r="6" fill="#10B981" />
              <circle cx="64" cy="49" r="6" fill="#3B82F6" />
            </svg>
            <span style={{ fontSize: "36px", fontWeight: 700, color: "#FFFFFF" }}>MIDAS</span>
            <div
              style={{
                display: "flex",
                marginLeft: "16px",
                backgroundColor: "rgba(245, 158, 11, 0.16)",
                border: "1px solid rgba(245, 158, 11, 0.45)",
                borderRadius: "999px",
                padding: "6px 16px",
                color: "#FCD34D",
                fontSize: "14px",
                fontWeight: 700,
              }}
            >
              99.4% Inbox Delivery
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "1000px" }}>
            <div style={{ display: "flex", fontSize: "52px", fontWeight: 700, color: "#FFFFFF", lineHeight: 1.15 }}>
              {title}
            </div>
            <div style={{ display: "flex", fontSize: "24px", fontWeight: 400, color: "#E9D5FF", lineHeight: 1.4 }}>
              {subtitle}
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
            <div style={{ display: "flex", gap: "40px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "13px", color: "#C39BC3", fontWeight: 700 }}>PROTECTION SLA</span>
                <span style={{ fontSize: "20px", color: "#FBBF24", fontWeight: 700 }}>Zero Domain Burn</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span style={{ fontSize: "13px", color: "#C39BC3", fontWeight: 700 }}>PACING SAFEGUARD</span>
                <span style={{ fontSize: "20px", color: "#FFFFFF", fontWeight: 700 }}>Bounded ≤ 5 Sends / Tick</span>
              </div>
            </div>
            <span style={{ fontSize: "18px", color: "#F59E0B", fontWeight: 700 }}>midas.pyrexxai.com</span>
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
    return new Response("Failed to generate OpenGraph image", { status: 500 });
  }
}