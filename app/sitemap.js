import { allPaths, SITE_URL } from '@/lib/content';

export default function sitemap() {
  return allPaths()
    .filter((p) => !/thank-you|meta-landing|imkhome/.test(p))
    .map((p) => ({ url: SITE_URL + encodeURI(p), changeFrequency: 'weekly', priority: p === '/' ? 1 : 0.7 }));
}
