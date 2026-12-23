// The content of the widgets on the live city pages (content/city-pages/), one type per kind of Elementor widget.
// scripts/extract-city-pages.py reads them from the pages copied from https://imkatconstruction.com;
// lib/render/cityWidgets.ts draws each one again with the live markup.

/** Text with its inline markup as on the live page (bold words, line breaks, links, the city name in a span) */
export type Html = string;

/** A photo as WordPress wrote it: the same attributes, so the page styles and sizes apply */
export interface Photo {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
  srcset?: string;
  sizes?: string;
  decoding?: string;
  loading?: string;
  fetchpriority?: string;
  title?: string;
}

export interface HeadingData {
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'div' | 'p' | 'span';
  html: Html;
  /** The page title drawn a second time (the phone hero): not a second <h1> */
  copy?: boolean;
  /** A figure that stays as written, where the page script would count up to the main site's (public/wp/js/app.js) */
  still?: boolean;
}

/** Where a photo, a list line or an icon box leads */
export interface LinkTo {
  href: string;
  target?: string;
  rel?: string;
}

/** An image widget holds a photo, or a drawing (a logo) written into the page */
export type ImageData = { photo: Photo; link?: LightboxLink; to?: LinkTo } | { svg: Html; to?: LinkTo };

/** A photo that opens large in Elementor's lightbox */
export interface LightboxLink {
  href: string;
  title: string;
  /** Elementor's own address of the lightbox action */
  actionHash: string;
}

/** A Google map showing an address */
export interface MapData {
  address: string;
  zoom: number;
}

export interface ButtonData {
  label: Html;
  /** No link: the button opens nothing by itself (role="button") */
  href?: string;
  target?: string;
  rel?: string;
  /** Elementor's hover movement ("float") */
  animation?: string;
  /** A drawing before the text */
  icon?: Html;
}

export interface IconListData {
  inline: boolean;
  items: { html: Html; icon?: Html; to?: LinkTo }[];
}

export interface CounterData {
  title?: Html;
  titleTag?: string;
  prefix: string;
  from: string;
  to: string;
  duration: string;
  delimiter: string;
  /** The number shown before the count-up runs */
  shown: string;
  suffix: string;
}

export interface IconBoxData {
  icon?: Html;
  title?: Html;
  titleTag?: string;
  description?: Html;
  /** The whole box's link; `iconLabel`: what a screen reader calls the linked icon */
  to?: LinkTo;
  iconLabel?: string;
}

export interface IconData {
  svg: Html;
  /** The icon is a link */
  to?: LinkTo;
}

/** The empty slot under "Homeowners Love Building With IMKAT." that the live site fills with its Google reviews */
export type ReviewsData = Record<string, never>;

/** The model cards: the site's script fills the grid; the page holds the tabs */
export interface ModelsData {
  count: string;
  tabs: { bedroom: string; label: string; active: boolean }[];
}

/** One finished project, as its card shows it */
export interface ProjectCard {
  href: string;
  photo: Photo;
  /** The same photo again, shown on hover */
  hover: Photo;
  title: string;
  location: string;
  /** Size, bedrooms, bathrooms: the class of each line and its text */
  facts: { kind: string; text: string }[];
  /** Drawings that differ from the other cards' */
  icons?: CardIcons;
  /** The WordPress id, in the city project list */
  id?: string;
  /** Shown after "Show more" */
  hidden?: boolean;
}

/** The drawings of the project cards, the same on every card */
export type CardIcons = Record<string, Html>;

export interface PhoneProjectCard {
  href: string;
  photo: Photo;
  title: string;
  location: string;
  facts: string[];
  /** Drawings that differ from the other cards' */
  icons?: Partial<PhoneProjectIcons>;
}

export interface PhoneProjectIcons {
  arrow: Html;
  arrowLabel: string;
  location: Html;
  facts: Html[];
}

/** The phone version of the project grid: small cards and "Load more" */
export interface PhoneProjectGrid {
  initialCount: string;
  page: string;
  perPage: string;
  total: string;
  listId: string;
  buttonId: string;
  button: string;
  cards: PhoneProjectCard[];
  icons: PhoneProjectIcons;
}

export interface ProjectGridData {
  cards: ProjectCard[];
  icons: CardIcons;
  phone?: PhoneProjectGrid;
}

/** The projects near the city, with "View All Projects" and "Show more" */
export interface CityProjectsData {
  initial: string;
  title: string;
  description: string;
  viewAll: { href: string; label: string };
  cards: ProjectCard[];
  more?: { remaining: string; label: string };
  icons: CardIcons;
}

/** The questions: Elementor's accordion, each answer a container holding one text widget */
export interface AccordionData {
  label: string;
  items: { item: string; open: boolean; question: Html; container: string; widget: string; answer: Html }[];
  icons: { opened: Html; closed: Html };
  /** The FAQ search data WordPress wrote next to the questions, as it wrote it */
  schema?: string;
}

/** The cost calculator starts as the live one does; the site draws its own (lib/calculator/) */
export interface CalculatorData {
  head?: { eyebrow: string; title: string; text: string; id?: string };
  /** The size shown first, 0 for the calculator's own default */
  size: number;
  presets: { label: string; size: number }[];
  /** The counties in the order the live list gives them */
  counties: string[];
  county?: string;
}

/** The city cards of /cities/ and /reno/cities/, with the search box and "Show more" */
/** A city card: `extra` on the cards a "Show more" button shows; `arrow` where it has another than the list's */
export interface CityCard {
  city?: string;
  photo?: Photo;
  title: string;
  href: string;
  label?: string;
  description?: Html;
  extra?: boolean;
  arrow?: Html;
}

export interface CityDirectoryData {
  search: { label: string; placeholder: string };
  region: string;
  cards: CityCard[];
  more: { label: string; more: string; less: string };
  empty: Html;
  icons: { search: Html; arrow: Html; more: Html };
  /** The list's own search and "Show more" script, as WordPress sent it (run by the site's script loader) */
  script: string;
}
