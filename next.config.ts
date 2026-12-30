import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  turbopack: {},
  typescript: { ignoreBuildErrors: true }
  , images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
        pathname: '/aida/**',
      },
    ],
  },
};

export default nextConfig;
