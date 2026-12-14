import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  watchOptions: {
    pollIntervalMs: 1000,
  },
};

export default nextConfig;
