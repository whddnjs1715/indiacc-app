import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'indospanishcc.org',
      },
      {
        protocol: 'https',
        hostname: '*.amchamspain.com', 
      },
      {
        protocol: 'https',
        hostname: 'amchamspain.com',
      },
    ],
  },
};

export default nextConfig;
