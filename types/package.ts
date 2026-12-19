// An interior package's page (/packages/package-1/ …, /reno/packages/…): content/package-pages.json
import type { SiteId } from './content';

export type FinishGroup = 'kitchen' | 'bathroom' | 'interior';

/** One finish: its photos, "Cabinets:" and what it is */
export interface Finish {
  /** The theme's class of the item, which sets its size in the grid ("cabinate-item") */
  slot: string;
  label: string;
  value: string;
  photos: string[];
}

export interface InteriorPackage {
  site: SiteId;
  /** Title and description for search engines, and the picture shown when the page is shared */
  title: string;
  description: string;
  shareImage: string;
  /** The post classes of the page's root ("post-24857") */
  post: string;
  number: number;
  /** "Modern White" */
  name: string;
  /** The photo behind the top of the page */
  hero: string;
  overview: string;
  /** Beside the Google logo: rating, reviews, homeowners */
  trust: string[];
  /** The same for both sites */
  finishes: Record<FinishGroup, Finish[]>;
}
