import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  reactStrictMode: true,
  // Pin the workspace root to this app to avoid the multi-lockfile warning.
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
