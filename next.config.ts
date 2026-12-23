import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    turbopackAdditionalRoots: {
      localGsap: { path: path.resolve(process.cwd(), "../GSAP"), ignoreIfMissing: true },
    },
  },
};

export default nextConfig;
