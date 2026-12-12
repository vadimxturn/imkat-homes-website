import { withPayload } from '@payloadcms/next/withPayload';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep WordPress-style URLs (/about-us/) so existing rankings and links carry over
  trailingSlash: true,
  images: { unoptimized: true },
  // files read from disk at request time (CMS blog posts, blog feed fallback, one-time import)
  outputFileTracingIncludes: {
    '/*': ['./content/cms/*-template-*.json', './content/cms/lists/*.html', './content/wp/html/{events,open-event,adu-projects,project}.html'],
    '/reno/*': ['./content/cms/*-template-*.json', './content/cms/lists/reno/*.html', './content/wp/html/reno/{reno-adu-projects,reno-project}.html'],
    '/cms-feed/*/projects': ['./content/cms/projects-template-*.json'],
    '/cms-feed/*': ['./public/wp/blog.json', './public/wp/reno/blog.json'],
    '/cms-import': ['./content/cms/import-*.json'],
  },
  async redirects() {
    return [
      { source: '/sitemap_index.xml/', destination: '/sitemap.xml', permanent: true },
      // live WordPress 301s /city/ to the cities archive
      { source: '/city/', destination: '/cities/', permanent: true },
      ...(await import('./redirects.mjs')).legacyRedirects,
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

export default withPayload(nextConfig, { devBundleServerPackages: false });
