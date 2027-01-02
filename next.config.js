/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: __dirname },
  images: { qualities: [75, 100] },
  async redirects() {
    return [
      // The homepage replaced the old link-in-bio page.
      { source: "/links", destination: "/", permanent: false },
      // Short links for the bios. The source is saved with each signup.
      { source: "/ig", destination: "/?utm_source=instagram", permanent: false },
      { source: "/tt", destination: "/?utm_source=tiktok", permanent: false },
      { source: "/chronicles", destination: "https://thomasjohnston.substack.com/", permanent: true },
      { source: "/substack", destination: "https://thomasjohnston.substack.com/", permanent: true },
      { source: "/discord", destination: "https://discord.gg/8tK967YJ6y", permanent: true },
      // The video in the freebies email, so it can be swapped without editing the email.
      { source: "/breakdown", destination: "https://thomasjohnston.substack.com/p/this-is-the-bitcoin-bottom", permanent: false },
      // Retired pages still linked from older posts and bios.
      { source: "/masterclass", destination: "/portfolio", permanent: true },
      { source: "/one", destination: "/portfolio", permanent: true },
      { source: "/apply", destination: "/portfolio", permanent: true },
    ];
  },
};

module.exports = nextConfig;
