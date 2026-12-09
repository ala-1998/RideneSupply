import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  devIndicators: false, //
  experimental: {
    agentUpgrade: "security",
  },
};

export default nextConfig;