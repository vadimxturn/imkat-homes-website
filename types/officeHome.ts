// An office site's home page (/sacramento/, /bay-area/, /walnut-creek/, /san-jose/): its entry in content/franchises/<site>.json
import type { PagePath } from './content';
import type { LivePage } from './livePage';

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
  /** Main home sections this office leaves out (the Phoenix office: the California calculator, open houses, financing and articles) */
  omit?: string[];
  /** The main home page with its sections in the office's words */
  page: LivePage;
  /** A piece of HTML with the office's phone number and links */
  localize: (html: string) => string;
}
