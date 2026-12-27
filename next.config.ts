import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // plain static files, served by Cloudflare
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
