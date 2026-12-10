import pages from '@/content/pages.json';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://imkatconstruction.com';

export function getPage(path) {
  return pages[path] || null;
}

export function allPaths() {
  return Object.keys(pages);
}
