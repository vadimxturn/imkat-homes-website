import { newCityPath } from './lib/regions.mjs';

const regionDestination = (d) => newCityPath(d) || d;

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
      // city pages live on their office's site (lib/regions.mjs): old addresses, and old links that led to them, go there
      ...(await import('./lib/regions.mjs')).cityRedirects(),
      ...(await import('./redirects.mjs')).legacyRedirects.map((r) => ({ ...r, destination: regionDestination(r.destination) })),
    ];
  },
  async rewrites() {
    // card data with phone-size photos (app/wp-data)
    return {
      beforeFiles: [
        { source: '/wp/:name(cards|ajax|blog).json', destination: '/wp-data/:name.json' },
        { source: '/wp/reno/:name(cards|ajax|blog).json', destination: '/wp-data/reno-:name.json' },
      ],
    };
  },
};

export default nextConfig;
