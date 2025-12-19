import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: __dirname,
  },
  // Optimize for deployment
  experimental: {
    optimizePackageImports: ["qrcode.react"],
  },
};

export default nextConfig;
