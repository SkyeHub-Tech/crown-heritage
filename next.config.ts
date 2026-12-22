import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Static export has no image optimisation server, so serve files as-is.
  images: { unoptimized: true },
};

export default nextConfig;
