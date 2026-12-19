// The blocks WordPress drew on the service, list and landing pages, as data: read by scripts/livepages/blocks.py, drawn
// by lib/render/liveBlocks.ts
import type { CardIcons, Html, PhoneProjectCard, PhoneProjectIcons, Photo, ProjectCard } from '@/types/cityPageWidgets';

interface Option {
  value: string;
  label: string;
}

/** The models of one category, or all, with the bathroom and area filters; the site's script fills the list */
export interface ModelFilterData {
  category?: string;
  bathrooms: Option[];
  areas: Option[];
}

/** The photo slider of one finished project; no project: an empty block */
export interface FeaturedProjectData {
  project?: {
    photos: Photo[];
    badge: string;
    title: string;
    facts: { icon: Html; text: string }[];
    description: Html;
    link: { href: string; label: string };
  };
}

/** The cards of the newest blog posts */
export interface PostsData {
  posts: { href: string; photo: Photo; category: string; title: string; date: string }[];
  icons: { arrow: Html; date: Html };
}

/** The interior package cards */
export interface PackagesData {
  packages: { href: string; photo: Photo; title: string; name: string; text: string }[];
}

/** A fixed choice of model cards */
export interface ModelCardsData {
  cards: { href: string; photo: Photo; hover: Photo; title: string; location: string; facts: string[] }[];
  icons: { arrow: Html; location: Html; facts: Html[] };
}

/** The moving wall of Google reviews in the widget's own slot (content/reviews-wall.html): nothing to fill in */
export type LandingReviewsData = Record<string, never>;

/** All models, with bedroom tabs and a bathroom filter; the site's script fills the list */
export interface ModelTabsData {
  tabs: Option[];
  bathrooms: Option[];
}

/** The blog's category buttons; the site's script fills the list */
export interface PostFilterData {
  topics: Option[];
}

/** All projects with the bedroom buttons: big cards, small ones on phones */
export interface ProjectListData {
  filters: Option[];
  cards: (ProjectCard & { bedrooms: string })[];
  icons: CardIcons;
  small: (PhoneProjectCard & { id: string; bedrooms: string })[];
  smallIcons: PhoneProjectIcons;
  /** Shown by the script when all projects are listed */
  endMessage?: string;
  /** The list's own filter script, as WordPress sent it (run by the site's script loader) */
  script: string;
}

/** The floor plan slider; the slider's script loads the photos */
export interface FloorPlansData {
  plans: { photo: string; alt: string; title: string; size: string }[];
}

/** "No events found." */
export interface NoteData {
  text: string;
  className?: string;
}

/** A line between two parts */
export type DividerData = Record<string, never>;

/** Links to city pages, without photos */
export interface CityLinksData {
  cities: { href: string; name: string; className: string }[];
  /** Whether the list stands in Elementor's older inner box */
  boxed?: boolean;
}
