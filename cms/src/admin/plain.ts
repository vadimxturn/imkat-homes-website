// The simpler CMS screens (docs/cms-franchise-plan.md, CMS7): the site picked at the top filters every list, technical
// fields only for the super admin, a link to the page on the website.
import type { BaseFilter } from 'payload';

/** The cookie the site picker (components/SitePicker.tsx) writes: a site id, or none for all of the user's sites */
export const SITE_COOKIE = 'cms-site';
export const pickedSite = (cookie: string | null | undefined): string | undefined => cookie?.match(new RegExp(`(?:^|;\\s*)${SITE_COOKIE}=([a-z0-9-]+)`))?.[1];

/** A list shows only the entries of the picked site. Access still decides what the user may see at all. */
export const bySite =
  (field = 'franchise'): BaseFilter =>
  ({ req }) => {
    const site = pickedSite(req.headers.get('cookie'));
    return site ? { [field]: { equals: site } } : null;
  };

/** File names, keys and addresses: shown to the super admin only (admin.components.Field) */
export const SUPER_ONLY = '/components/SuperOnlyField#SuperOnlyField';

/** The page on the website, for the "View on website" button (admin.preview) */
export const onWebsite = (path: unknown) => (typeof path === 'string' && path.startsWith('/') ? `${process.env.SITE_URL || 'https://imkat-homes-website.vercel.app'}${path}` : null);

/** For admin.hidden: a collection only the super admin needs in the menu */
export const notSuper = ({ user }: { user: unknown }) => (user as { role?: string } | null)?.role !== 'super_admin';

/**
 * For admin.hidden: a collection whose entries belong only to the main site and Reno (the sites with their own
 * pages). Office franchises (/bay-area/ …) have none there, so their users do not get it in the menu.
 */
export const noOwnPages = ({ user }: { user: unknown }) => {
  const u = user as { role?: string; sites?: (string | { id: string })[] | null } | null;
  return u?.role !== 'super_admin' && !(u?.sites ?? []).some((s) => (typeof s === 'string' ? s : s?.id) === 'reno');
};
