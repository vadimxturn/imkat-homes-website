import { APIError, type Field, type GlobalConfig } from 'payload';
import { isSuper, loggedIn, superOnly } from '../access/roles';
import { ConflictError, contentStore } from '../cityPages/store';
import { SITES_FILE, sitesProblem, sitesToJson } from '../contentTypes/sites';
import { notSuper } from '../admin/plain';
import { restoreGlobalAsDraft } from '../collections/restoreAsDraft';

const siteGroupFields = (hasRegion: boolean): Field[] => [
  { type: 'row', fields: [{ name: 'name', type: 'text' }, { name: 'origin', type: 'text' }, { name: 'basePath', type: 'text' }] },
  { type: 'row', fields: [{ name: 'stateCode', type: 'text' }, { name: 'stateName', type: 'text' }, ...(hasRegion ? [{ name: 'region', type: 'text' as const }] : [])] },
  { type: 'row', fields: [{ name: 'phoneDisplay', type: 'text' }, { name: 'phoneE164', type: 'text' }, { name: 'phoneSchema', type: 'text' }] },
  { type: 'row', fields: [{ name: 'licenseState', type: 'text' }, { name: 'licenseNumber', type: 'text' }, { name: 'useSiteRating', type: 'checkbox' }] },
  { name: 'quoteHref', type: 'text' },
  { name: 'projectsText', type: 'textarea' },
  { name: 'trustChecks', type: 'array', fields: [{ name: 'text', type: 'text' }] },
  { name: 'trustStats', type: 'array', fields: [{ type: 'row', fields: [{ name: 'value', type: 'text' }, { name: 'label', type: 'text' }] }] },
];

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site & Office Settings',
  admin: {
    hidden: notSuper,
    group: 'Settings',
    description: 'Edits content/settings/sites.json (Main & Reno phone numbers, license, trust stats). Publish writes the file.',
  },
  versions: { drafts: true },
  // shared by every site: the super admin's
  access: { read: loggedIn, readVersions: superOnly, update: superOnly },
  hooks: restoreGlobalAsDraft({
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published') return data;
        if (!isSuper(req)) throw new APIError('Only a super admin publishes this.', 403, null, true);
        const knownSha = (data.fileSha !== undefined ? data.fileSha : originalDoc?.fileSha) as string | undefined;
        if (!knownSha && !originalDoc?.fileSha) return data;
        const store = contentStore();
        const cur = await store.read(SITES_FILE);
        if (!cur) throw new APIError(`Missing ${SITES_FILE}`, 500, null, true);
        if (knownSha !== cur.sha) {
          throw new APIError(`${SITES_FILE} changed since it was imported. Re-import before editing.`, 409, null, true);
        }
        const nextData = {
          main: data.main ? { ...(originalDoc?.main ?? {}), ...data.main } : originalDoc?.main,
          reno: data.reno ? { ...(originalDoc?.reno ?? {}), ...data.reno } : originalDoc?.reno,
        };
        const problem = sitesProblem(cur.text, nextData);
        if (problem) throw new APIError(problem, 400, null, true);
        const { text, changed } = sitesToJson(cur.text, nextData);
        if (!changed) {
          data.source = cur.text;
          data.fileSha = cur.sha;
          return data;
        }
        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        try {
          data.fileSha = await store.write(SITES_FILE, text, cur.sha, `CMS: ${SITES_FILE}, by ${who}`);
        } catch (e) {
          if (e instanceof ConflictError) throw new APIError(`${e.message}. Re-import before editing.`, 409, null, true);
          throw e;
        }
        data.source = text;
        return data;
      },
    ],
  }),
  fields: [
    { name: 'fileSha', type: 'text', admin: { hidden: true } },
    { name: 'source', type: 'textarea', admin: { hidden: true } },
    {
      type: 'tabs',
      tabs: [
        { label: 'Main Site (CA)', fields: [{ name: 'main', type: 'group', fields: siteGroupFields(false) }] },
        { label: 'Reno Site (NV)', fields: [{ name: 'reno', type: 'group', fields: siteGroupFields(true) }] },
      ],
    },
  ],
};
