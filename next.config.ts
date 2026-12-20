import type { NextConfig } from "next";

/** Sent with every response. The host may add more, such as HTTPS-only (Strict-Transport-Security). */
const security = [
  // No other site may show these pages in a frame, so nobody can trick a click on them.
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: security }],
  images: {
    formats: ["image/avif", "image/webp"],
    // The defaults, plus 512: most engravings on the home page fall between 384 and 640.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 512],
    qualities: [75, 85],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
