/** @type {import("next").NextConfig} */
const nextConfig = {
  // Export statique : hébergement Cloudflare (assets) + Worker pour /admin/
  output: 'export',
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'images.pexels.com' },
    ],
  },
}
module.exports = nextConfig
