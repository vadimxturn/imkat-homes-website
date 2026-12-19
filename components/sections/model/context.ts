import type { Model } from '@/types/model';
import type { SiteSettings } from '@/types/site';

/** The client's design (main site): what lib/buyerPages.js works out for the plan (cost, closest plans, questions, related cards) */
export interface ModelExtras {
  name: string;
  duplex: boolean;
  label: string;
  cost: string | null;
  calculatorHtml: string | null;
  compare: { href: string; name: string; photo: string; size: string; rooms: string; cost: string; fees: string; current: boolean }[];
  faq: { question: string; answerHtml: string }[];
  /** Addresses of the closest plans, drawn as cards in the related row */
  related: string[];
}

/** What every model section gets besides its own settings */
export interface ModelContext {
  model: Model;
  site: SiteSettings;
  /** Only on the client's pages (content/client-design.json) */
  extras: ModelExtras | null;
  /** Fills the {tokens} of template text */
  t: (text: string) => string;
  href: (href: string) => string;
  /** The page fixes for a piece of captured HTML (links, photo sizes, Reno copy) */
  polish: (html: string) => string;
}

export interface ModelSectionProps<S> {
  section: S;
  ctx: ModelContext;
}
