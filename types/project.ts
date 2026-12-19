// One finished project's page content, the same shape for the main site and for /reno/ (types/content.ts for records).
import type { PagePath, SiteId } from './content';
import type { Gallery, SizedPhoto } from './photo';

/** The video tour: a YouTube video that plays in place, behind a cover photo */
export interface ProjectVideo {
  youtubeUrl: string;
  /** WordPress media id and file of the cover photo; without one the player shows YouTube's own picture */
  cover?: { id: number; src: string };
}

/** A related project's card, drawn large (computers, with a second photo shown on hover) and small (phones) */
export interface RelatedCard {
  href: string;
  name: string;
  location: string;
  /** Square feet, as shown: "490" */
  area: string;
  bedrooms: number;
  bathrooms: number;
  photo: SizedPhoto;
  hoverPhoto: SizedPhoto;
  phonePhoto: SizedPhoto;
}

/** "ADU model behind this build": the plan's card, linking to its page */
export interface PlanCard {
  href: string;
  name: string;
  photo: SizedPhoto;
  /** As shown: "462 sq", "1 Bedroom", "1 Bathroom" */
  area: string;
  bedrooms: string;
  bathrooms: string;
}

/** The facts of the overview grid, in their order on the page */
export const PROJECT_FACTS = ['location', 'area', 'bedrooms', 'year', 'style', 'bathrooms'] as const;
export type ProjectFact = (typeof PROJECT_FACTS)[number];

export interface Project {
  path: PagePath;
  site: SiteId;
  /** Copied again from live (content/wp/recaptured.json): drawn in the live layout to the last block */
  live: boolean;
  /** The photo behind the top of the page; the older copies have it in their page styles */
  heroPhoto?: string;
  /** Classes WordPress put on the page's root (post id, project types) */
  rootClass: string;
  title: string;
  /** "VIEW ALL 12 PHOTOS" */
  photoCount: number;
  /** The large photo on computers, when the CMS changed it; otherwise it is in the page's styles */
  mainPhoto?: string;
  /** The photo grid at the top on computers (four photos), and the slider that replaces it on phones */
  cover: Gallery;
  slider: { slides: SizedPhoto[]; thumbs: SizedPhoto[] };
  /** The plan this home was built from, when the page names one */
  planCard?: PlanCard;
  /** Text of each fact; a fact the page does not give is left out */
  facts: Partial<Record<ProjectFact, string>>;
  /** "Project details": plain text */
  details: string;
  /** Matterport tour, when there is one */
  tourHref?: string;
  highlights: {
    title?: string;
    text?: string;
    video?: ProjectVideo;
    /** "View all photos" leads here */
    gallery: Gallery;
  };
  /** The three related projects WordPress chose (Reno pages, and main projects the card list lacks; the main site
   *  otherwise chooses them itself) */
  related: RelatedCard[];
}
