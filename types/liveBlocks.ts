// The blocks WordPress drew on the service, list and landing pages, as data: read by scripts/livepages/blocks.py, drawn
// by lib/render/liveBlocks.ts
import type { FaqItem } from '@/components/sections/shared/FaqSection';
import type { CardIcons, CityCard, Html, PhoneProjectCard, PhoneProjectIcons, Photo, ProjectCard } from '@/types/cityPageWidgets';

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
  /** The box's class, where it is not the blog's slider: the other posts under a post */
  className?: string;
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
  plans: { photo: string; alt: string; title: string; size: string; lazy?: boolean }[];
}

/** "No events found." */
export interface NoteData {
  text: string;
  className?: string;
  /** A <span> (a post's category badge) instead of a <p> */
  tag?: 'span';
}

/** A line between two parts */
export type DividerData = Record<string, never>;

/** Links to city pages, without photos */
export interface CityLinksData {
  cities: { href: string; name: string; className: string }[];
  /** Whether the list stands in Elementor's older inner box */
  boxed?: boolean;
}

/** Empty room between two parts */
export type SpacerData = Record<string, never>;

/** A countdown to `date` (seconds since 1970); Elementor's script fills the digits */
export interface CountdownData {
  date: number;
  units: { unit: string; label: string }[];
  /** What each unit shows before the script runs */
  digits?: string;
}

/** Stars: `rating` of `scale`, each star drawn with `icon` */
export interface RatingData {
  rating: number;
  scale: number;
  worst: number;
  icon: Html;
}

/** A WordPress menu without sub-menus: `nav` and `list` are the classes of its <nav> and <ul> */
export interface NavMenuData {
  nav: string;
  list: string;
  items: { className: string; href: string; label: string; rel?: string }[];
}

/** Elementor's form (types/form.ts) */
export type { Form as FormData } from '@/types/form';

/** A panel that slides in (Elementor's off-canvas), with the label screen readers announce */
export interface OffCanvasData {
  label: string;
}

/** Elementor's tabs: the title of each tab, and the number Elementor gave the widget (the tabs' ids end with it) */
export interface TabsData {
  number: string;
  titles: string[];
}

/** The coming events as cards, or `none`: the line shown when there are none */
export interface EventsData {
  events: { href: string; photo: Photo; title: string; location: string; time: string; date: string; more: string }[];
  icons: { location?: Html; time?: Html; date?: Html };
  none?: string;
}

/** The client's questions inside an Elementor accordion (office questions pages) */
export interface FaqListData {
  items: FaqItem[];
}

/** The blog's featured posts slider: a slide per post; `script`: its own (run by the site's script loader) */
export interface BlogSliderData {
  slides: { photo: string; badge: string; date: string; title: string; excerpt: Html; href: string; more: string }[];
  dateIcon: Html;
  script: string;
}

/** The city cards of one region with a "Show more" button, and the list's own script */
export interface CityRegionData {
  region: string;
  cards: CityCard[];
  more: string;
  icons: { arrow: Html; more: Html };
  script: string;
}

/** Cards of all the cities of an office */
export interface OfficeCitiesData {
  cards: CityCard[];
  arrow: Html;
}

/** A post's details line (Elementor's post info): one item per detail, `type` "date" and the like */
export interface PostInfoData {
  items: { id: string; itemprop?: string; type: string; icon: Html; html: Html }[];
}

/** A post's article: the menu of its parts (`anchor`: a part's id) and the parts */
export interface ArticleData {
  nav: { anchor: string; label: string }[];
  bodyHtml: Html;
}
