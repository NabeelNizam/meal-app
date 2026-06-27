import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@aejkatappaja/phantom-ui"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.themealdb.com",
      },
    ],
  },
};

export default nextConfig;
