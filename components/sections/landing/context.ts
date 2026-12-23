import type { LiveContext } from '@/components/sections/live/context';
import type { CityLanding, LandingLine } from '@/types/landing';

/** What every landing section gets besides its own settings */
export interface LandingContext {
  entry: CityLanding;
  /** The city's wording of a line, or the template's */
  line: (name: LandingLine) => string;
  /** Fills the {tokens} of template text */
  t: (text: string) => string;
  href: (href: string) => string;
  /** What the blocks drawn with the live widgets get (components/sections/live/widgets.tsx) */
  live: LiveContext;
  /** The page fixes for a piece of HTML, photos loading when the visitor gets near them */
  polish: (html: string) => string;
}

export interface LandingSectionProps<S> {
  section: S;
  ctx: LandingContext;
}
