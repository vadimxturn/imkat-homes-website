import type { Project } from '@/types/project';
import type { SiteSettings } from '@/types/site';

/** What every project section gets besides its own settings */
export interface ProjectContext {
  project: Project;
  site: SiteSettings;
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
