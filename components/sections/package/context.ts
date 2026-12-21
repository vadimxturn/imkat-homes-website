import type { InteriorPackage } from '@/types/package';
import type { SiteSettings } from '@/types/site';

/** What every section of an interior package page gets */
export interface PackageSectionProps {
  pkg: InteriorPackage;
  site: SiteSettings;
  /** The page fixes for a piece of HTML (links, photo sizes, Reno copy) */
  polish: (html: string) => string;
}
