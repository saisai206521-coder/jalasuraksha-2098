
import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  env: {
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: process.env.GOOGLE_MAPS_API_KEY,
  },
  experimental: {
    allowedDevOrigins: [
        "https://9000-firebase-jala-suraksha-1763570994891.cluster-w5vd22whf5gmav2vgkomwtc4go.cloudworkstations.dev",
        "https://6000-firebase-jala-suraksha-1763570994891.cluster-w5vd22whf5gmav2vgkomwtc4go.cloudworkstations.dev"
    ]
  }
};

export default nextConfig;
