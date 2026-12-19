import type { Model } from '@/types/model';
import type { SiteSettings } from '@/types/site';

/** What every model section gets besides its own settings */
export interface ModelContext {
  model: Model;
  site: SiteSettings;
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
