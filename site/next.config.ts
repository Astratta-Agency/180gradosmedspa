import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      { source: "/quiropodia", destination: "/pedicure-clinico", permanent: true },
      { source: "/equipo", destination: "/nosotros", permanent: true },
      { source: "/en/team", destination: "/en/about", permanent: true },
    ];
  },
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
