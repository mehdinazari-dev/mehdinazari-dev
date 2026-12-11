import { ImageResponse } from "next/og";

export const alt = "Mehdi Nazari — Web Designer in Ottawa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fbfbf9",
          padding: "72px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 24,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#19574f",
            fontWeight: 600,
          }}
        >
          Ottawa, Ontario
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div style={{ fontSize: 78, lineHeight: 1.05, color: "#16181c", maxWidth: 980 }}>
            Mehdi Nazari builds websites that small businesses can actually run.
          </div>
          <div style={{ fontSize: 30, color: "#585f5c" }}>
            WordPress · React · Next.js — design through to deployment
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #e0e2de",
            paddingTop: 28,
            fontSize: 26,
            color: "#8b918e",
          }}
        >
          <span>mehdinazari.dev</span>
          <span style={{ color: "#19574f" }}>Open work permit</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
