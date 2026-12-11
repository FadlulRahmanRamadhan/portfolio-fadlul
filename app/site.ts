// Di Vercel, VERCEL_PROJECT_PRODUCTION_URL otomatis berisi domain produksi
// (mis. portfolio-fadlul.vercel.app). Ganti dengan domain sendiri jika nanti punya.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";
