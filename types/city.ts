// One city page's content, the same shape whichever file or site it comes from. The template renders only this.
import type { PagePath, SiteId, CityRules } from './content';
import type { ImageRef } from './templates';
import type { Stat } from './site';

export interface NearbyCity {
  name: string;
  path: PagePath;
}

export interface City {
  path: PagePath;
  site: SiteId;
  name: string;
  county: string;
  /** Area named next to the city: "Placer County", or "Carson City" for a consolidated city */
  place: string;
  /** City with its area, for the hero chip on Reno pages: "Sparks, Washoe County" */
  cityPlace: string;
  region: string;
  /** State code when it is not the site's (an Arizona city of the Phoenix office: "AZ") */
  state?: string;
  /** Search words for the map: "Auburn, Placer County, CA" */
  mapQuery: string;
  hero: { image: ImageRef; title: string; intro: string; checks: string[] };
  trusted: { title: string; text: string; stats: Stat[] };
  options: { title: string; lead: string; items: { title: string; text: string }[] };
  estimate: { title: string; text: string };
  rules: {
    title: string;
    paragraphs: string[];
    /** The general "plans that meet code" points, when the heading is about rules */
    checklist: boolean;
    /** Local rules of this city ("What You Can Build in …"), when they have been written */
    local?: Partial<CityRules>;
  };
  process: { title: string; text: string };
  projects: { text: string };
  reasons: { title: string; paragraphs: string[] };
  nearby: NearbyCity[];
  cta: { title: string; text: string };
}
