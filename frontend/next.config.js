/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Performance optimizations
  swcMinify: true,

  // Experimental features for better performance
  experimental: {
    optimizePackageImports: ['recharts', 'react-toastify'],
  },

  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: '*.railway.app',
        pathname: '/uploads/**',
      },
      {
        protocol: 'https',
        hostname: '*.up.railway.app',
        pathname: '/uploads/**',
      },
    ],
    minimumCacheTTL: 60,
  },

  // Enable module transpilation for specific packages
  transpilePackages: ['recharts', 'leaflet'],

  // Reduce first load time
  poweredByHeader: false,
  compress: true,
}

module.exports = nextConfig
