/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: __dirname },
  images: { qualities: [75, 100] },
};

module.exports = nextConfig;
