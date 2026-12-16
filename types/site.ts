// Settings of each site the app serves (content/settings/sites.json). Business facts live here, never in components.

import type { SiteId } from './content';

export interface Phone {
  /** As shown: "(916) 702-7802" */
  display: string;
  /** For tel: links: "+19167027802" */
  e164: string;
  /** For structured data: "+1-916-702-7802" */
  schema: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface SiteSettings {
  id: SiteId;
  name: string;
  /** Address of the live site; NEXT_PUBLIC_SITE_URL overrides it (lib/data/sites.ts) */
  origin: string;
  /** "" for the main site, "/reno" for Reno */
  basePath: string;
  state: { code: string; name: string };
  phone: Phone;
  /** IMKAT's contractor licence: the only one it holds, also on the Reno site (never claim a Nevada one) */
  license: { state: string; number: string };
  /** Opens the estimate popup */
  quoteHref: string;
  /** Show the Google rating of content/reviews.json in place of older figures in the copy */
  useSiteRating: boolean;
  /** Default trust points for pages whose data has none of their own */
  trust: { checks: string[]; stats: Stat[] };
  /** Default intro of the projects section */
  projectsText: string;
  /** Region named on pages whose data names none, e.g. "Northern Nevada" */
  region?: string;
}
