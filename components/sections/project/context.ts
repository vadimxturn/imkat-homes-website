import type { Project } from '@/types/project';
import type { SiteSettings } from '@/types/site';

/** The client's design (main site): what lib/buyerPages.js works out for the project (cost, closest plan, related homes, questions) */
export interface ProjectExtras {
  facts: { label: string; html: string }[];
  plan: { href: string; name: string; size: number; photo: string } | null;
  priced: boolean;
  faq: { question: string; answerHtml: string }[];
  related: { href: string; name: string; city: string; size: number; beds: number; baths: number; cardHtml: string }[];
}

/** What every project section gets besides its own settings */
export interface ProjectContext {
  project: Project;
  site: SiteSettings;
  /** Only on the client's main-site pages (content/client-design.json) */
  extras: ProjectExtras | null;
  /** Fills the {tokens} of template text; `more` adds tokens for one text */
  t: (text: string, more?: Record<string, string>) => string;
  href: (href: string) => string;
  polish: (html: string) => string;
  /** The same, for the photos at the top of the page: they load first */
  polishTop: (html: string) => string;
  /** The accessible name of a link that holds only an icon or a photo */
  linkLabel: (href: string) => string | undefined;
}

export interface ProjectSectionProps<S> {
  section: S;
  ctx: ProjectContext;
}
