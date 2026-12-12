import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/capital-raising',
        destination: '/digital-asset-valuation',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
