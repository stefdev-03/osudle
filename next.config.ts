import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "a.ppy.sh" },
      { protocol: "https", hostname: "osu.ppy.sh", pathname: "/images/layout/**" },
    ],
  },
};

export default nextConfig;
