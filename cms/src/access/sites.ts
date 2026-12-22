// The sites the CMS edits: the main site and the franchises (docs/cms-franchise-plan.md). Every entry belongs to one,
// worked out from its address: /reno/…, /bay-area/… belong to that franchise, everything else to the main site.
// The franchises themselves are the Franchises collection; this list holds the five there were when the CMS got roles,
// which is enough for the collections whose entries come from addresses (a new franchise's pages are Franchise pages,
// which carry their franchise).
import type { Field } from 'payload';

export const SITES = [
  { label: 'Main site (imkatconstruction.com)', value: 'main' },
  { label: 'Reno', value: 'reno' },
  { label: 'Sacramento', value: 'sacramento' },
  { label: 'Bay Area', value: 'bay-area' },
  { label: 'Walnut Creek', value: 'walnut-creek' },
  { label: 'San Jose', value: 'san-jose' },
] as const;
export type SiteId = (typeof SITES)[number]['value'];
/** The franchises: what a franchise admin or SEO editor can be given. The main site is the super admin's. */
export const FRANCHISES = SITES.filter((s) => s.value !== 'main');

const FRANCHISE_PATH = new RegExp(`^/(${FRANCHISES.map((s) => s.value).join('|')})(?:/|$)`);
export const siteOfPath = (path: unknown): SiteId => ((typeof path === 'string' && path.match(FRANCHISE_PATH)?.[1]) || 'main') as SiteId;

type Doc = Record<string, unknown>;
/** Where each collection's entries belong */
export const SITE_OF = {
  byPath: (d: Doc) => siteOfPath(d.path),
  bySite: (d: Doc) => (d.site === 'reno' ? 'reno' : 'main') as SiteId,
  main: () => 'main' as SiteId,
  /** Franchise pages carry their franchise */
  own: (d: Doc) => d.franchise as SiteId,
};

/**
 * The entry's site, read-only, worked out on every save. From the stored entry when there is one, so a changed address
 * sent through the API cannot move an entry to another site.
 */
export const siteField = (of: (d: Doc) => SiteId): Field => ({
  name: 'franchise',
  label: 'Site',
  type: 'text',
  index: true,
  admin: { readOnly: true, position: 'sidebar', components: { Cell: '/components/cells#SiteCell' } },
  // on create Payload passes an empty originalDoc (no id): then the entry's own data decides
  hooks: { beforeChange: [({ originalDoc, siblingData }) => of((originalDoc as Doc | undefined)?.id ? (originalDoc as Doc) : (siblingData as Doc))] },
});
