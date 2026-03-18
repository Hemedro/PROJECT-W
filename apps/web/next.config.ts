import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@project-w/lib", "@project-w/types", "@project-w/ui"]
};

export default nextConfig;
