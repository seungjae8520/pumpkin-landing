import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/pumpkin-landing",
  images: { unoptimized: true },
};

export default nextConfig;
