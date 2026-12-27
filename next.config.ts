import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // plain static files, served by Cloudflare
  experimental: { globalNotFound: true }, // each language has its own layout, so the 404 page needs one too
  images: { unoptimized: true }, // there is no server to resize images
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
