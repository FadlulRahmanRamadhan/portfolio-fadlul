import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Ikon saat situs ditambahkan ke layar utama iPhone/iPad
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #9333ea, #db2777)",
          color: "white",
          fontSize: 120,
          fontWeight: 700,
        }}
      >
        F
      </div>
    ),
    { ...size }
  );
}
