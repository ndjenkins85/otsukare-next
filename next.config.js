/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/projects/otsukare',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
}

module.exports = nextConfig
