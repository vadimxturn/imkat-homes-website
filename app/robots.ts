import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/content';

export default function robots(): MetadataRoute.Robots {
  // Preview deployments stay out of Google until you point the real domain here.
  const isProd = process.env.VERCEL_ENV === 'production' && process.env.NEXT_PUBLIC_SITE_URL;
  return isProd
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: `${SITE_URL}/sitemap.xml` }
    : { rules: { userAgent: '*', disallow: '/' } };
}
