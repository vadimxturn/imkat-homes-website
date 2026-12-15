import type { OfficeHome } from '@/types/officeHome';

/** What every office home section gets besides its own settings */
export interface OfficeContext {
  office: OfficeHome;
  /** Fills the {tokens} of template text */
  t: (text: string) => string;
  /** A page address on this office site when it has the page, else the main site's */
  href: (href: string) => string;
  /** The page fixes for a piece of HTML; the first photos of the page load at once */
  polish: (html: string) => string;
}

export interface OfficeSectionProps<S> {
  section: S;
  ctx: OfficeContext;
}
