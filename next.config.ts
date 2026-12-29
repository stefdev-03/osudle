import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "a.ppy.sh" },
    ],
  },
};

export default nextConfig;
