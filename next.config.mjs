import { withPayload } from '@payloadcms/next/withPayload';

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep WordPress-style URLs (/about-us/) so existing rankings and links carry over
  trailingSlash: true,
  images: { unoptimized: true },
  // files read from disk at request time (CMS blog posts, blog feed fallback, one-time import)
  outputFileTracingIncludes: {
    '/*': ['./content/cms/post-template-*.json'],
    '/cms-feed/*': ['./public/wp/blog.json', './public/wp/reno/blog.json'],
    '/cms-import': ['./content/cms/import-*.json'],
  },
  async redirects() {
    return [
      { source: '/sitemap_index.xml/', destination: '/sitemap.xml', permanent: true },
      // live WordPress 301s /city/ to the cities archive
      { source: '/city/', destination: '/cities/', permanent: true },
    ];
  },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
