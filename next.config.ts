import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: false,
  logging: {
    fetches: {
      fullUrl: true,
    },
    browserToTerminal: true,
  },
};

export default nextConfig;
