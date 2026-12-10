import paths from '@/content/paths.json';

const LIVE = 'https://imkatconstruction.com';
const built = new Set(paths);

/**
 * Map a link from the WordPress site to this site.
 * Rebuilt pages stay relative; pages not rebuilt yet (cities, projects,
 * blog posts) point back to the live WordPress site so nothing 404s.
 */
export function mapHref(href) {
  if (!href) return '#';
  if (href.startsWith('#')) return href;
  if (/^(mailto:|tel:)/.test(href)) return href;
  let path = href;
  if (path.startsWith(LIVE)) path = path.slice(LIVE.length) || '/';
  if (!path.startsWith('/')) return href; // external
  if (path === '/sitemap.xml') return path;
  let clean = path.split('#')[0].split('?')[0];
  try { clean = decodeURIComponent(clean); } catch {}
  const withSlash = clean.endsWith('/') ? clean : clean + '/';
  if (built.has(withSlash)) return path;
  return LIVE + path;
}
