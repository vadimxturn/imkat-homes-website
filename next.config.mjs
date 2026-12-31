import fs from 'node:fs';
import path from 'node:path';
import { newCityPath } from './lib/regions.mjs';

// an old redirect that led to a city goes straight to its new address; the office sites' "any other city" rule
// (/walnut-creek/cities/:city/ to the list) keeps to the old live addresses (…-adu-builder), so it no longer catches the
// city pages now at /<office>/cities/<city>/
// the old office-city rules list the city pages' old names; a name without "-adu-builder" (rocklin, fremont, saratoga,
// colfax) is now also a city page's new name on that office's site, and would loop
const groupRule = (src) => src.replace(/:city\(([a-z0-9|-]+)\)\/$/, (all, g) => `:city(${g.split('|').filter((c) => /-adu-builders?$/.test(c)).join('|')})/`);
// an office's own articles (content/extra/office-posts.json, /phoenix/<slug>/) are pages of that office: the office's
// "any other address goes to the main site" rule skips them
const officePosts = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'extra', 'office-posts.json'), 'utf8'));
const withOfficePosts = (source) => {
  const m = source.match(/^\/([a-z0-9-]+)\/:path\(/);
  const slugs = m ? officePosts.filter((g) => g.office === m[1]).map((g) => g.path.split('/')[2]) : [];
  return slugs.length ? source.replace(':path(', `:path((?!(?:${slugs.join('|')})/?$)`) : source;
};
const regionRule = (r) => ({
  ...r,
  source: withOfficePosts(r.destination === '/cities/:city/' ? groupRule(r.source) : /\/cities\/:city\/$/.test(r.source) && r.destination === '/cities/' ? r.source.replace(/:city\/$/, ':city(.+-adu-builders?)/') : r.source),
  destination: newCityPath(r.destination) || r.destination,
});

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
      ...(await import('./redirects.mjs')).legacyRedirects.map(regionRule),
    ];
  },
  async headers() {
    return (await import('./lib/securityHeaders.mjs')).securityHeaders();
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
