import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // The illustrations are already small WebP files whose background must stay
    // exactly #F5F3F8 to blend with the page. Recompressing could shift it.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
      // Blog posts are imported as strings.
      "*.md": { type: "raw" },
    },
  },
};

export default nextConfig;
