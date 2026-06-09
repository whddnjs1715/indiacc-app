import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.sanity.io',  // ← 이 줄 추가!
      },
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
