import type { City } from '@/types/city';
import type { SiteSettings } from '@/types/site';

/** What every city section gets besides its own settings */
export interface CityContext {
  city: City;
  site: SiteSettings;
  /** Fills the {tokens} of template text for this page */
  t: (text: string) => string;
  /** A link of the template, for this page's site */
  href: (href: string) => string;
  /** The page fixes for a piece of captured HTML (links, photo sizes, rating, Nevada copy) */
  polish: (html: string) => string;
}

export interface SectionProps<S> {
  section: S;
  ctx: CityContext;
}
