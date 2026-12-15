// One model plan's page content (/models/…/ and /reno/models/…/), the same shape for both sites.
import type { PagePath, SiteId } from './content';

export interface ModelStyle {
  /** "Classic", "Spanish" … */
  name: string;
  src: string;
}

export interface Model {
  path: PagePath;
  site: SiteId;
  /** Classes WordPress put on the page's root (post id) */
  rootClass: string;
  name: string;
  /** "1 Bedroom ADU Model", with its list page */
  category: { label: string; href: string };
  /** As shown: "462 sq", "1 Bedroom", "1 Bathroom", "1 Closet" */
  facts: { area: string; bedrooms: string; bathrooms: string; closets: string };
  /** The plan in the 3D design tool (contradovip.com) */
  designerHref: string;
  /** The floor plan photo as captured (WordPress's sizes) */
  floorPlanHtml: string;
  /** "Floor Plan Overview" text: rich text as captured */
  introHtml: string;
  /** The same plan in each style, in the order of the tabs */
  styles: ModelStyle[];
  /** The related plans row as captured (the main site puts the closest plans in it) */
  relatedHtml: string;
}
