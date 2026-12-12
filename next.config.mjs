/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep WordPress-style URLs (/about-us/) so existing rankings and links carry over
  trailingSlash: true,
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/sitemap_index.xml/', destination: '/sitemap.xml', permanent: true },
      // live WordPress 301s /city/ to the cities archive
      { source: '/city/', destination: '/cities/', permanent: true },
      ...(await import('./redirects.mjs')).legacyRedirects,
    ];
  },
};

export default nextConfig;
