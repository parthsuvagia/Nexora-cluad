import { ImageResponse } from "next/og";

export const alt = "Nexora Infotech – Your Technology Partner for Digital Growth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #F8FCFF 0%, #E0F2FE 55%, #BAE6FD 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: "linear-gradient(135deg,#38BDF8,#0284C7)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 44, fontWeight: 800 }}>N</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 40, fontWeight: 800, color: "#0F172A" }}>Nexora</span>
            <span style={{ fontSize: 18, letterSpacing: 8, color: "#0284C7", fontWeight: 700 }}>INFOTECH</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 68, fontWeight: 800, color: "#0F172A", lineHeight: 1.1, maxWidth: 960 }}>Building Digital Solutions That Move Your Business Forward.</span>
          <span style={{ fontSize: 28, color: "#64748B", marginTop: 24 }}>Websites · Software · CRM · Web Applications · Surat, India</span>
        </div>
      </div>
    ),
    size,
  );
}
