import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Clean URLs with a trailing slash (same convention as the Bethesda site).
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    // Next.js 16: every quality value used by <Image> must be listed here.
    qualities: [75, 85],
  },
  turbopack: {
    // A stray package-lock.json in the user folder confuses root detection.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
