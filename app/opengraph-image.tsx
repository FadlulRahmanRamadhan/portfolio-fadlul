import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Fadlul Rahman Ramadhan — Full Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "public/foto-wisuda.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          background:
            "radial-gradient(circle at 15% 20%, rgba(168,85,247,0.35), transparent 45%), radial-gradient(circle at 85% 85%, rgba(236,72,153,0.3), transparent 45%), #07070f",
          color: "white",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 680 }}>
          <div style={{ fontSize: 28, color: "#c084fc", letterSpacing: 4 }}>
            PORTFOLIO
          </div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.1, marginTop: 18 }}>
            Fadlul Rahman Ramadhan
          </div>
          <div style={{ fontSize: 36, color: "#f9a8d4", marginTop: 22 }}>
            Full Stack Developer
          </div>
          <div style={{ fontSize: 26, color: "#9ca3af", marginTop: 26 }}>
            Laravel • React • React Native • MySQL
          </div>
        </div>
        {/* ImageResponse hanya mendukung <img>, bukan next/image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoSrc}
          alt=""
          width={300}
          height={420}
          style={{
            objectFit: "cover",
            borderRadius: 150,
            border: "4px solid rgba(168,85,247,0.7)",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
