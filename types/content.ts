// Types of the site's content (docs/rebuild-plan.md, stage 1).
// They describe the JSON files as they are today, so new TypeScript code can read them safely. When a page type is
// converted to components, its data gets a cleaner type of its own here, and later the CMS fills the same type.

/** The two sites the app serves: Sacramento/Bay Area at "/", Reno at "/reno/". Office sites are sections of "main". */
export type SiteId = 'main' | 'reno';

/** A page path, always with leading and trailing slash: "/", "/about-us/", "/reno/cities/sparks-adu-builder/". */
export type PagePath = `/${string}`;

/**
 * One page as captured from WordPress (`content/wp/pages.json`, `pages-reno.json`) or built by `lib/` from data
 * (extra, local, landing, Reno pages). Rendered by `components/WpPage.jsx`.
 */
export interface PageRecord {
  /** Key of the page HTML: `content/wp/html/<id>.html`, or "extra:/path/" etc. for built pages */
  id: string;
  site: string;
  /** Root of the WordPress assets, "/wp" or "/wp/reno" */
  wpBase: string;
  globalCss: string;
  title: string;
  description: string;
  ogImage: string;
  /** Robots meta as WordPress wrote it, e.g. "follow, index, max-snippet:-1, …" or "follow, noindex" */
  robots: string;
  /** JSON-LD blocks, each a JSON string */
  schema: string[];
  bodyClass: string;
  /** Stylesheets the page used on the live site */
  css: string[];
  /** Key of the header and footer in the shell's `parts` */
  header: string;
  footer: string;
  /** Keys of the popups in the shell's `popups` */
  popups: string[];
  /** Set for pages drawn by a template from their data instead of from captured HTML */
  template?: PageTemplateRef;
}

/** Which template draws a page, and for which address */
export interface PageTemplateRef {
  type: 'city' | 'post' | 'project' | 'event' | 'eventClient' | 'model' | 'package' | 'packageClient' | 'live' | 'landing' | 'officeHome';
  path: PagePath;
}

/** Header, footer and popup HTML shared by many pages (`content/wp/shell.json`, `shell-reno.json`). */
export interface Shell {
  parts: Record<string, string>;
  popups: Record<string, string>;
  bodyClass: string;
}

/** A card in the "ADU options" row of a city page. */
export interface CityOption {
  title: string;
  text: string;
}

/** Fields shared by both kinds of city data. Text fields may contain simple HTML (links, <strong>). */
export interface CityTextBase {
  name: string;
  county: string;
  region: string;
  title: string;
  description: string;
  hero: string;
  lat: number;
  lng: number;
  h_hero: string;
  intro: string;
  h_trusted: string;
  trusted: string;
  h_options: string;
  options_lead: string;
  options: CityOption[];
  h_estimate: string;
  estimate: string;
  h_rules: string;
  regulations: string;
  h_process: string;
  process: string;
  h_reasons: string;
  reasons: string;
  h_cta: string;
  cta: string;
  nearby: string[];
}

/** The 91 redesigned main-site city pages (`content/cities/cities.json`, owned by session A). */
export interface CityPageData extends CityTextBase {
  path: PagePath;
  slug: string;
  legacy: string;
  isNew: boolean;
  opt_detached: string;
  opt_attached: string;
  opt_garage: string;
  projects_text: string;
  hero_checks: string[];
  stats: unknown[];
}

/** The 141 city pages that came from the office sites (`content/extra/cities.json`), keyed by path. */
export interface ExtraCityData extends CityTextBase {
  heroAlt?: string;
}

/** "What You Can Build in <city>": the local ADU rules (`content/extra/city-details.json`), keyed by path. */
export interface CityRules {
  permit: string;
  where: string;
  lot: string;
  detached: string;
  attached: string;
  garage: string;
  fees: string;
  steps: string;
}
export type CityRulesKey = keyof CityRules;
