// One finished project's page content, the same shape for the main site and for /reno/ (types/content.ts for records).
import type { PagePath, SiteId } from './content';
import type { Gallery, SizedPhoto } from './photo';

/** The facts of the overview grid, in their order on the page */
export const PROJECT_FACTS = ['location', 'area', 'bedrooms', 'year', 'style', 'bathrooms'] as const;
export type ProjectFact = (typeof PROJECT_FACTS)[number];

export interface Project {
  path: PagePath;
  site: SiteId;
  /** Classes WordPress put on the page's root (post id, project types) */
  rootClass: string;
  title: string;
  /** "VIEW ALL 12 PHOTOS" */
  photoCount: number;
  /** The photo grid at the top on computers (four photos), and the slider that replaces it on phones */
  cover: Gallery;
  slider: { slides: SizedPhoto[]; thumbs: SizedPhoto[] };
  /** The card of the model plan this home was built from, when the page has one */
  modelCardHtml: string;
  /** Text of each fact; a fact the page does not give is left out */
  facts: Partial<Record<ProjectFact, string>>;
  /** "Project details": plain text */
  details: string;
  /** Matterport tour, when there is one */
  tourHref?: string;
  highlights: {
    title?: string;
    text?: string;
    /** The video widget as captured (its settings hold the YouTube address and the cover photo) */
    videoHtml?: string;
    /** "View all photos" leads here */
    gallery: Gallery;
  };
  /** Reno pages: the related cards as WordPress drew them (the main site chooses them from data) */
  relatedHtml: string;
  /** Reno pages: the reviews block as captured */
  reviewsHtml?: string;
}
