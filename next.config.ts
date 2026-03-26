import type { NextConfig } from 'next';

const nextConfig = {
  output: 'standalone',
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
  typescript: { ignoreBuildErrors: true },
  env: {
    EMAIL_USER: process.env.EMAIL_USER,
    EMAIL_PASS: process.env.EMAIL_PASS,
    EMAIL_TO: process.env.EMAIL_TO,
    INFO_EMAIL_TO: process.env.INFO_EMAIL_TO,
  },
} satisfies import('next').NextConfig;


export default nextConfig;