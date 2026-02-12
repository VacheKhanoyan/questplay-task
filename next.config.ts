import type { NextConfig } from "next";

const nextConfig = {
  experimental: {
    turbopack: {
      root: __dirname,
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'imageapi.bpsgameserver.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
} as unknown as NextConfig; // Bypass the strict check

export default nextConfig;