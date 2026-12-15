// Links in templates are written as on the main site. On another site they lead to that site's own copy of the page
// when it has one (/adu-models/ on a Reno page opens /reno/adu-models/).
import { pathSet } from '@/lib/render/polish';
import type { SiteSettings } from '@/types/site';

export function siteHref(site: SiteSettings, href: string): string {
  if (!site.basePath || !href.startsWith('/') || href.startsWith(site.basePath + '/')) return href;
  const local = site.basePath + href;
  return pathSet().has(local) ? local : href;
}

/** The same for every link in a piece of captured HTML */
export const siteLinks = (site: SiteSettings, html: string): string =>
  site.basePath ? html.replace(/href="(\/[^"#?]*)/g, (all, p: string) => `href="${siteHref(site, p)}`) : html;
