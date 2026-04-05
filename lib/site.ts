export const siteName = "DocDazzle";
export const siteTagline = "Fast document tools with no signup wall.";
export const siteDescription =
  "Convert PDFs, Word files, and images in a bold, trust-first web app designed for students and office users.";

export function getBaseUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}
