/** Where the site lives. Share images, the sitemap and robots.txt need full addresses. */
export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000");
