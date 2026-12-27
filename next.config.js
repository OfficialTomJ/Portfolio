/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: __dirname },
  images: { qualities: [75, 100] },
  async redirects() {
    return [
      // The homepage replaced the old link-in-bio page.
      { source: "/links", destination: "/", permanent: false },
      { source: "/chronicles", destination: "https://thomasjohnston.substack.com/", permanent: true },
      { source: "/substack", destination: "https://thomasjohnston.substack.com/", permanent: true },
      { source: "/discord", destination: "https://discord.gg/8tK967YJ6y", permanent: true },
      // Retired pages still linked from older posts and bios.
      { source: "/masterclass", destination: "/portfolio", permanent: true },
      { source: "/one", destination: "/portfolio", permanent: true },
      { source: "/apply", destination: "/portfolio", permanent: true },
    ];
  },
};

module.exports = nextConfig;
