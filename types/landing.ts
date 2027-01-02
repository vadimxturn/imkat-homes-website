// One city ad landing page (/stockton/, /adu-sacramento/ …): content/landing/city-pages.json, all on the main site.
import type { PagePath } from './content';

/** Lines a city may word its own way; left out, the page shows the template's line (content/templates/landing-page.json) */
export type LandingLine = 'team' | 'family' | 'localTeam' | 'projectsText' | 'areasTitle' | 'areasText';

/** A section of the template whose heading a city shows in full on phones too */
export type LandingFullHeading = 'models' | 'projects';

export interface LandingArea {
  /** Elementor id of the label: the page stylesheet places it */
  id: string;
  name: string;
  hideOnPhone?: boolean;
}

export interface CityLanding {
  path: PagePath;
  id: string;
  /** The WordPress page: its stylesheet (post-<id>.css) is scoped to this id */
  postId: string;
  city: string;
  /** Owner's own hero heading after the city name ("ADU Builder and Contractor"); left out, the template's "Your Trusted ADU Builder in <city>" */
  h1After?: string;
  title: string;
  description: string;
  /** The picture of a shared link; left out, the map */
  ogImage?: string;
  robots?: string;
  /** The service area map, as WordPress sized it */
  mapImage: { class: string; src: string; srcset?: string; sizes: string; width: number; height: number; alt: string };
  areas: LandingArea[];
  lines: Partial<Record<LandingLine, string>>;
  /** How the city's live page differs from the template's layout */
  layout: {
    /** Section labels drawn as gold pills (models, projects, reviews) */
    pills?: boolean;
    /** "phone": the "Family-owned since 2016" label shows on phones only */
    familyEyebrow?: 'phone';
    fullHeadingsOnPhone?: LandingFullHeading[];
    /** Badges under the hero hidden on phones, or everywhere */
    hideBadges?: { team?: 'phone' | 'all'; license?: 'phone' };
    /** The "How it works" button opens the long estimate form (popup 30852) */
    longEstimateForm?: boolean;
    /** The reasons heading as Fairfield's live page has it: "4 reasons Fairfield build an ADU." */
    shortReasons?: boolean;
  };
}
