import settings from '@/content/settings/sites.json';
import type { SiteId } from '@/types/content';
import type { SiteSettings } from '@/types/site';
import { oneRating } from '@/lib/seo';

const SITES = settings as Record<SiteId, SiteSettings>;

export function getSite(id: SiteId): SiteSettings {
  const site = SITES[id];
  if (!site) throw new Error(`content/settings/sites.json: no site "${id}"`);
  return site;
}

/** The site a page address belongs to: a site of content/settings/sites.json by its basePath (/reno/). Office sites (/sacramento/ …) are part of the main site. */
export const siteOf = (path: string): SiteId => Object.values(SITES).find((s) => s.basePath && path.startsWith(`${s.basePath}/`))?.id ?? 'main';

/** The Google rating of content/reviews.json, where the site shows that one (`useSiteRating`). */
export function withSiteRating(site: SiteSettings, text: string, context = ''): string {
  if (!site.useSiteRating) return text;
  // the rating is recognised by what follows it ("4.9★", "4.9 Google rating"), so a stat's label is read along;
  // the two are joined by a tag, as they are in the page
  const [rated] = oneRating(`${text}${JOIN}${context}`).split(JOIN);
  return rated ?? text;
}
const JOIN = '</join>';

/** Address of the live site, for canonical links, the sitemap and structured data */
export const SITE_URL: string = process.env.NEXT_PUBLIC_SITE_URL || getSite('main').origin;
