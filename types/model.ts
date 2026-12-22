// One model plan's page content (/models/…/ and /reno/models/…/), the same shape for both sites.
import type { PagePath, SiteId } from './content';
import type { SizedPhoto } from './photo';

export interface ModelStyle {
  /** "Classic", "Spanish" … */
  name: string;
  src: string;
}

/** A plan's card in a row of plans: photo (a second one on hover), name, size and rooms as shown */
export interface ModelCard {
  href: string;
  name: string;
  /** "494 sq" */
  area: string;
  /** "1 Bedroom" */
  bedrooms: string;
  bathrooms: string;
  photo: SizedPhoto;
  hover: { src: string; loading?: 'lazy' };
}

export interface Model {
  path: PagePath;
  site: SiteId;
  /** Copied again from live (content/wp/recaptured.json): drawn in the live layout to the last block */
  live: boolean;
  /** The photo behind the top of the page; the older copies have it in their page styles */
  heroPhoto?: string;
  /** The CMS changed that photo: it is not the one in the page styles */
  newHero?: boolean;
  /** Classes WordPress put on the page's root (post id) */
  rootClass: string;
  name: string;
  /** "1 Bedroom ADU Model", with its list page */
  category: { label: string; href: string };
  /** As shown: "462 sq", "1 Bedroom", "1 Bathroom", "1 Closet" */
  facts: { area: string; bedrooms: string; bathrooms: string; closets: string };
  /** The plan in the 3D design tool (contradovip.com) */
  designerHref: string;
  /** The floor plan photo, with WordPress's media id */
  floorPlan: { photo: SizedPhoto; mediaId: number };
  /** "Floor Plan Overview" text: rich text as captured */
  introHtml: string;
  /** The same plan in each style, in the order of the tabs */
  styles: ModelStyle[];
  /** The plans WordPress showed in the related row */
  related: ModelCard[];
}
