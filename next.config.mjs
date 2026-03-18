/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  onDemandEntries: {
    maxInactiveAge: 15 * 1000,
    maxSize: 50 * 1000 * 1000,
  },
  experimental: {
    turbopack: {
      resolveAlias: {},
    },
  },
  env: {
    BUILD_ID: new Date().getTime().toString(),
  },
}

export default nextConfig
