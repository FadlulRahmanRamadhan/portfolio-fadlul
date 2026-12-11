import type { Metadata } from "next";
import "./globals.css";

// Di Vercel, VERCEL_PROJECT_PRODUCTION_URL otomatis berisi domain produksi
// (mis. portfolio-fadlul.vercel.app). Ganti dengan domain sendiri jika nanti punya.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const title = "Fadlul Rahman Ramadhan | Portfolio";
const description =
  "Full Stack Developer & Computer Systems Graduate. Membangun aplikasi web dan mobile dengan Laravel, React, React Native, dan MySQL.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Fadlul Rahman Ramadhan" }],
  keywords: [
    "Fadlul Rahman Ramadhan",
    "Full Stack Developer",
    "Web Developer",
    "Laravel",
    "React",
    "React Native",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "Fadlul Rahman Ramadhan",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
