// A page of the live site drawn by its family's components (components/sections/<family>/), with its own content
// (content/live-pages/<family>/). Written by scripts/live-pages.py.
import type { PagePath } from '@/types/content';

export interface LivePage {
  path: PagePath;
  family: string;
  /** The Elementor root: its template's number, and the classes of the page */
  root: { id: string; postType: string; type: string; cls: string; /** Set on the client's own designs */ custom?: string };
  /** The page's own styles (a hero photo) */
  style?: string;
  /** The sections, in page order */
  order: string[];
  /** What each holds: the types are the family's (components/sections/<family>/types.ts) */
  sections: Record<string, unknown>;
  /** The questions were changed in the CMS: the page's search data is made from them (lib/content.js) */
  faqEdited?: boolean;
  /** Where the page differs from the components, by the id they use: classes, Elementor settings, the ids themselves */
  classes?: Record<string, string>;
  settings?: Record<string, string>;
  ids?: Record<string, string>;
  /** The name links on the page point to (#plans), by container; empty: none here */
  anchors?: Record<string, string>;
  /** Containers whose inline style on this page is another than the component's ('': none) */
  styles?: Record<string, string>;
  /** Containers only some pages have and whose content does not tell it (a line, a background photo) */
  parts?: string[];
  /** Containers whose parts stand in another order on this page: the ids of the parts */
  moved?: Record<string, string[]>;
}
