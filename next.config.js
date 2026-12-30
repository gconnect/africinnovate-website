/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: { cpus: 2 },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
        port: '',
        pathname: '**',
      },
    ],
  },
}

module.exports = nextConfig
