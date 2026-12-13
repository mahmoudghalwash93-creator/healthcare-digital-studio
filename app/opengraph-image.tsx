import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Healthcare Digital Studio — Your Practice. Digitally Elevated.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B1B18",
          padding: "72px 80px",
          color: "#F7F4EF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: "#1E6F5C",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
            }}
          >
            H
          </div>
          <div style={{ fontSize: 24, letterSpacing: -0.5 }}>Healthcare Digital Studio</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, lineHeight: 1.02, letterSpacing: -3 }}>Your Practice.</div>
          <div style={{ fontSize: 84, lineHeight: 1.02, letterSpacing: -3, color: "#E0C79B" }}>Digitally Elevated.</div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 22, color: "#F7F4EF99" }}>
          <div>Websites &amp; digital experiences for doctors and clinics</div>
          <div>Egypt · Arab region · Worldwide</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
