// An office site's home page (/sacramento/, /bay-area/, /walnut-creek/, /san-jose/): its entry in content/franchises/<site>.json
import type { PagePath } from './content';

export interface OfficeOffer {
  eyebrow?: string;
  title: string;
  text: string;
  cta: string;
}

export interface OfficeCity {
  name: string;
  /** Left out: the city has no page yet and shows without a link */
  href?: string;
}

export interface OfficeQuestion {
  q: string;
  /** Rich text */
  a: string;
}

export interface OfficeHome {
  path: PagePath;
  /** "sacramento", "bay-area" … */
  key: string;
  offer: OfficeOffer;
  areasHead: { title: string; text: string };
  cities: OfficeCity[];
  faqHead: { title: string; text: string };
  faq: OfficeQuestion[];
  /** The main home page's blocks in the office's words, with its phone number and links */
  blocks: Record<string, string>;
  /** The same phone number and links for a piece of HTML */
  localize: (html: string) => string;
}
