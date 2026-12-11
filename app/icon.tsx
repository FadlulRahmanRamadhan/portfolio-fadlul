import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Favicon: monogram "F" dengan gradasi ungu-pink seperti tema portofolio
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 14,
          background: "linear-gradient(135deg, #9333ea, #db2777)",
          color: "white",
          fontSize: 44,
          fontWeight: 700,
        }}
      >
        F
      </div>
    ),
    { ...size }
  );
}
