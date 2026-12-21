// Roles (docs/cms-franchise-plan.md, CMS4):
// - super admin: everything, users, the main site and every franchise;
// - franchise admin: edits and publishes the entries of the franchises given to them, nothing else;
// - SEO editor: reads the entries of their franchises, edits and publishes only SEO Pages there.
// Access is checked on the server for every request (lists, single entries, versions, publish).
import { APIError, type Access, type PayloadRequest } from 'payload';
import { siteOfPath } from './sites';

export type Role = 'super_admin' | 'franchise_admin' | 'seo_editor';
export const ROLES: { label: string; value: Role }[] = [
  { label: 'Super admin (everything: users, main site, all franchises)', value: 'super_admin' },
  { label: 'Franchise admin (edit and publish their franchises)', value: 'franchise_admin' },
  { label: 'SEO editor (search titles and descriptions of their franchises)', value: 'seo_editor' },
];

// `sites`: the user's franchises (relationship to Franchises, whose ids are their names: reno, bay-area …)
type CmsUser = { role?: Role; sites?: (string | { id: string })[] | null };
const userOf = (req: PayloadRequest) => req.user as CmsUser | null;
export const roleOf = (req: PayloadRequest): Role | undefined => userOf(req)?.role;
export const isSuper = (req: PayloadRequest) => roleOf(req) === 'super_admin';
/** The franchises of a user who is not a super admin; never the main site */
export const sitesOf = (req: PayloadRequest): string[] =>
  (userOf(req)?.sites ?? []).map((s) => (typeof s === 'string' ? s : s?.id)).filter((s): s is string => Boolean(s) && s !== 'main');

export const loggedIn: Access = ({ req }) => Boolean(req.user);
export const superOnly: Access = ({ req }) => isSuper(req);

/** The entries of the user's sites, for the given roles; a super admin gets all of them */
const ownSites =
  (roles: Role[]): Access =>
  ({ req }) => {
    if (isSuper(req)) return true;
    const role = roleOf(req);
    const sites = sitesOf(req);
    return Boolean(role && roles.includes(role) && sites.length) && { franchise: { in: sites } };
  };
export const readOwnSites = ownSites(['franchise_admin', 'seo_editor']);
export const editOwnSites = ownSites(['franchise_admin']);
export const editSeoOwnSites = ownSites(['franchise_admin', 'seo_editor']);

/** Access for a collection whose entries belong to a site: read, versions, edit; never created or deleted here */
export const siteAccess = (edit: Access = editOwnSites) => ({
  read: readOwnSites,
  readVersions: onVersions(readOwnSites),
  update: edit,
  create: () => false,
  delete: () => false,
});

/** Publish (and every change that writes to the website) is allowed only for the entry's own site */
export function assertCanPublish(req: PayloadRequest, doc: { franchise?: unknown; path?: unknown }, seo = false) {
  if (isSuper(req)) return;
  const role = roleOf(req);
  const site = (doc.franchise as string | undefined) ?? siteOfPath(doc.path);
  const allowed = role === 'franchise_admin' || (seo && role === 'seo_editor');
  if (!allowed || !sitesOf(req).includes(site)) {
    throw new APIError(seo ? 'You can publish only the pages of your own franchises.' : 'You can publish only the pages of your own franchises. SEO editors publish under Google results (SEO).', 403, null, true);
  }
}

/** Franchises: all for a super admin, the user's own for the others */
/** A read rule for the versions of the same entries: there the fields are under "version", the entry's id is "parent" */
export const onVersions =
  (access: Access): Access =>
  async (args) => {
    const where = await access(args);
    if (typeof where !== 'object') return where;
    return Object.fromEntries(Object.entries(where).map(([k, v]) => [k === 'id' ? 'parent' : `version.${k}`, v]));
  };
export const readOwnFranchises: Access = ({ req }) => (isSuper(req) ? true : Boolean(req.user) && sitesOf(req).length > 0 && { id: { in: sitesOf(req) } });
export const editOwnFranchises: Access = ({ req }) => (isSuper(req) ? true : roleOf(req) === 'franchise_admin' && sitesOf(req).length > 0 && { id: { in: sitesOf(req) } });
