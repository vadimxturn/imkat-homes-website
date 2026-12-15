import type { CityLanding, LandingLine } from '@/types/landing';

/** What every landing section gets besides its own settings */
export interface LandingContext {
  entry: CityLanding;
  /** The city's wording of a line, or the template's */
  line: (name: LandingLine) => string;
  /** Fills the {tokens} of template text */
  t: (text: string) => string;
  href: (href: string) => string;
  /** The page fixes for a piece of captured HTML; the first photos of the page load at once */
  polish: (html: string) => string;
}

export interface LandingSectionProps<S> {
  section: S;
  ctx: LandingContext;
}
