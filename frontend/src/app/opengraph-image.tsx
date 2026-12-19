import { ImageResponse } from "next/og";
import { profile, profileInitials } from "@/lib/profile";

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
          backgroundColor: "#f6f5f1",
          color: "#141414",
          padding: "64px",
          fontFamily: "sans-serif",
          border: "16px solid #141414",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700, letterSpacing: "0.1em" }}>
          <span style={{ color: "#ff6a3d" }}>&lt;</span>{profileInitials}<span style={{ color: "#ff6a3d" }}>/&gt;</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.0, maxWidth: 900 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 36, marginTop: 24, color: "#4a4a4a" }}>
            {profile.headline}
          </div>
        </div>
        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ background: "#c6f135", padding: "12px 24px", fontSize: 24, fontWeight: 700, border: "3px solid #141414" }}>
            AI / ML
          </div>
          <div style={{ background: "#ff6a3d", padding: "12px 24px", fontSize: 24, fontWeight: 700, border: "3px solid #141414" }}>
            FULL STACK
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
