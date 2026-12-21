import type { CityPageContext } from '@/components/sections/city-live/context';

/** What every container and widget of a live page gets besides its data. The same section can stand on another page with
 *  other Elementor ids, classes or settings: those are the page's own (content/live-pages/) */
export interface LiveContext extends CityPageContext {
  idOf: (id: string) => string;
  clsOf: (id: string) => string | undefined;
  /** An address as the site serves it (a link to the old site leads to this one) */
  hrefOf: (href: string) => string;
  settingsOf: (id: string) => string | undefined;
  /** Whether the page has a container that only some pages have */
  has: (id: string) => boolean;
  anchorOf: (id: string) => string | undefined;
  /** A container's inline style on this page ('': none), where it is another than the component's */
  styleOf: (id: string) => string | undefined;
  /** The ids of a container's parts, where the page has them in another order */
  orderOf: (id: string) => string[] | undefined;
}

export interface SectionProps<D> {
  /** The section's content */
  s: D;
  c: LiveContext;
}
