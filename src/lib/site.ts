export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://portfolio-profissional-gold.vercel.app"
).replace(/\/+$/, "");