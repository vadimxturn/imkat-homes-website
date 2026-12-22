// The sections of the client's own design (the "imk-…" blocks), as data: read by scripts/livepages/client.py, drawn by
// components/sections/client/. Texts are plain words; a field of type Html keeps its markup.
import type { Html, Photo, ProjectGridData } from '@/types/cityPageWidgets';
import type { ModelCardsData } from '@/types/liveBlocks';

export interface Cta {
  label: string;
  href: string;
  newTab?: boolean;
}

/** The small label, title and intro of a section. `id`: the title's id, which names the section */
export interface Head {
  id?: string;
  eyebrow: string;
  title: string;
  text?: string;
  /** The button on the right of the head */
  link?: Cta;
}

/** A line with a drawing: what is good about the financing */
export interface Point {
  icon: Html;
  title: string;
  text: string;
}

export interface Fact {
  title: string;
  text: string;
}

export interface PhotoCard extends Fact {
  photo: Photo;
}

interface Section {
  head: Head;
  tone?: 'cream' | 'dark';
  /** The name links on the page point to (#inv-cases) */
  anchor?: string;
}

export interface SvcHeroData {
  head: Head;
  /** The primary button, then the outlined one */
  ctas: Cta[];
  checks?: string[];
  points?: Point[];
  rating?: { value: string; text: string };
  /** A photo with a small note on it, a phone screen, or a video that opens on a click (then the hero is centred) */
  photo?: Photo;
  chip?: { strong?: string; text: string };
  phone?: Photo;
  video?: { youtube: string; poster: Photo };
}

export interface SvcCtaData {
  head: Partial<Head> & { title: string };
  checks: string[];
  ctas: Cta[];
  photo: Photo;
  /** The photo is a person, standing on the box's edge */
  person?: boolean;
}

/** Text and a button beside a photo */
export interface SplitData extends Section {
  cta: Cta;
  photo?: Photo;
  benefits?: Fact[];
  phone?: Photo;
  points?: Point[];
  /** White cards behind the points */
  white?: boolean;
}

export interface PhotoCardsData extends Section {
  cards: PhotoCard[];
}

export interface ProjectRowData extends Section {
  projects: ProjectGridData;
  /** In the box WordPress puts around its project list */
  boxed?: boolean;
}

export interface ModelRowData extends Section {
  models: ModelCardsData;
}

export interface StatsData extends Section {
  photo: Photo;
  stats: { value: string; label: string }[];
}

export interface CompareData extends Section {
  label: string;
  /** The first column names the rows, the last one is IMKAT's */
  columns: string[];
  rows: string[][];
}

export interface CasesData extends Section {
  cases: { photo: Photo; title: string; badge: { text: string; value: string }; specs: { name: string; value: string }[] }[];
}

export interface RegionsData extends Section {
  regions: { title: string; cities: { name: string; href?: string }[] }[];
  note: { text: string; link: Cta };
}

export interface CareCard {
  /** Its place in the grid, as the styles name it */
  kind: 'offer' | 'meals' | 'bath' | 'meds' | 'home' | 'fin';
  tag?: string;
  title: string;
  text: string;
  link?: Cta;
  photo: Photo;
}

export interface CareData extends Section {
  cards: CareCard[];
}

/** An office on the map */
export interface OfficePin {
  name: string;
  lat: number;
  lng: number;
  addr: string;
  url: string;
}

export interface OfficeMapData {
  label: string;
  offices: OfficePin[];
}

export interface OfficeListData {
  offices: { eyebrow: string; name: string; text: string; map: string; address: string; visit: string; hours: { days: string; time: string }[]; ctas: Cta[] }[];
}

export interface CoverageData {
  head: Head;
  label: string;
  stats: { value: string; label: string }[];
  offices: (OfficePin & { serves: string })[];
}

/** The estimate card at the bottom of the city lists (components/ui/EstimateCta) */
export interface EstimateCardData {
  eyebrow: string;
  title: string;
  text: string;
  button: Cta;
}

export interface AreasData {
  head: Head;
  /** Ends the ids of the title and the search box */
  suffix: string;
  /** The city list of /cities/ instead of the home page's */
  directory?: boolean;
  cities: { name: string; href?: string }[];
  contactHref: string;
}

export interface LegalHeroData {
  head: Head;
  /** The wide, centred one of the offices page */
  offices?: boolean;
}

export interface LegalTextData {
  /** A list of the headings beside the text */
  contents?: boolean;
  html: Html;
}

export interface IntroData {
  eyebrow: string;
  title: Html;
  text: string;
  ctas: Cta[];
  /** A number that counts up, or the rating with its star */
  stats: { value: string; label: string; star?: boolean }[];
  photos: Photo[];
  badge: { title: string; text: string };
  trust: { label: string; logos: Photo[] };
}

export interface OpenHouseData {
  head: Head;
  steps: Fact[];
  ctas: Cta[];
  photo: Photo;
  /** Leads to the events; the page script fills in the next one */
  ticket: { href: string; label: string; title: string; text: string };
}

export interface InteriorData {
  head: Head;
  photo: Photo;
  packages: Fact[];
  cta: Cta;
  note: string;
}

export interface FinancingData {
  head: Head;
  points: Point[];
  cta: Cta;
  note: string;
  phone: Photo;
}

export interface JourneyData {
  head: Head;
  phases: { title: string; text: string; steps: PhotoCard[]; fact?: PhotoCard & { tag: string } }[];
}

export interface ContactField {
  name: string;
  id: string;
  label: string;
  placeholder: string;
  /** A one-line field's type; none: a text box */
  type?: string;
  autocomplete?: string;
  required?: boolean;
  half?: boolean;
}

export interface ContactData {
  head: Head;
  items: { icon: Html; label: string; value: string; text: string; href: string; newTab?: boolean }[];
  map: { src: string; title: string };
  card: { title: string; text: string };
  form: {
    /** The WordPress form the message is sent as */
    name: string;
    post: string;
    id: string;
    pageTitle: string;
    /** Filled by the page script (where the visitor came from), or fixed */
    hidden: { name: string; value?: string }[];
    fields: ContactField[];
    submit: string;
  };
}

export interface ThankYouData {
  head: Head;
  next: string;
  steps: Fact[];
  ctas: Cta[];
  photo: Photo;
  caption: string;
}
