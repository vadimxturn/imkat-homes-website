// One finished project's page content, the same shape for the main site and for /reno/ (types/content.ts for records).
import type { PagePath, SiteId } from './content';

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
  /** WordPress's photo galleries, kept as they were captured: the cover grid (computers), the slider (phones) and the
   *  gallery under the video. Each is the inside of its Elementor widget. */
  coverGalleryHtml: string;
  sliderHtml: string;
  /** The Elementor settings of the cover grid and the lower gallery (columns, lightbox) */
  coverGallerySettings: string;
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
    galleryHtml: string;
  };
  /** Reno pages: the related cards as WordPress drew them (the main site chooses them from data) */
  relatedHtml: string;
  /** Reno pages: the reviews block as captured */
  reviewsHtml?: string;
}
