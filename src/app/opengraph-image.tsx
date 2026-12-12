import { ImageResponse } from "next/og";

export const alt = "Nexora Infotech – Your Imagination. Our Development.";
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
          background: "linear-gradient(135deg, #F7FAFC 0%, #EAF7FC 55%, #C9ECF8 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: "linear-gradient(135deg,#087FB8,#27BCD0)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 44, fontWeight: 800 }}>N</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 40, fontWeight: 800, color: "#102D46" }}>Nexora</span>
            <span style={{ fontSize: 18, letterSpacing: 8, color: "#087FB8", fontWeight: 700 }}>INFOTECH</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 68, fontWeight: 800, color: "#142E42", lineHeight: 1.1, maxWidth: 960 }}>Your Imagination. Our Development.</span>
          <span style={{ fontSize: 28, color: "#607587", marginTop: 24 }}>Websites · Software · CRM · Web Applications · Surat, India</span>
        </div>
      </div>
    ),
    size,
  );
}
