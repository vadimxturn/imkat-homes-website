import type { MetadataRoute } from 'next';
import { allPaths, getPage, SITE_URL } from '@/lib/content';

// Every indexable page on both sites (Sacramento/Bay Area at "/", Reno at "/reno/")
export default function sitemap(): MetadataRoute.Sitemap {
  return allPaths()
    .filter((p) => !/thank-you|meta-landing|imkhome/.test(p))
    .filter((p) => !/noindex/.test(getPage(p)?.robots || ''))
    .concat(['/garage-conversion/'])
    .map((p) => ({ url: SITE_URL + encodeURI(p), changeFrequency: 'weekly', priority: p === '/' || p === '/reno/' ? 1 : 0.7 }));
}
