import { ImageResponse } from "next/og";
import { profileInitials } from "@/lib/profile";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: "#c6f135",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#141414",
          fontWeight: 800,
          border: "4px solid #141414",
        }}
      >
        {profileInitials}
      </div>
    ),
    { width: 32, height: 32 }
  );
}
