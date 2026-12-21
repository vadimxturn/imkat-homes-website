import { APIError, type CollectionConfig } from 'payload';
import { assertCanPublish, siteAccess } from '../access/roles';
import { SITE_OF, siteField } from '../access/sites';
import { ConflictError, contentStore } from '../cityPages/store';
import { mergePublish } from '../contentTypes/mergePublish';
import { MODEL_STYLES_FILE, modelStyleFromEntry, modelStylesJsonFromEdit } from '../contentTypes/cmsLists';
import { notSuper } from '../admin/plain';


export const Models: CollectionConfig = {
  slug: 'models',
  labels: { singular: 'Model Style Fix', plural: 'Models' },
  admin: {
    useAsTitle: 'slug',
    group: 'Settings',
    defaultColumns: ['slug', 'mode', '_status', 'updatedAt'],
    listSearchableFields: ['slug'],
    description: 'Which style photos each model page shows. Publish writes the rules into the website.',
    // a technical list: the super admin's
    hidden: notSuper,
  },
  versions: { drafts: true },
  access: siteAccess(),
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        assertCanPublish(req, originalDoc);

        const store = contentStore();
        const cur = await store.read(MODEL_STYLES_FILE);
        if (!cur) throw new APIError(`Missing ${MODEL_STYLES_FILE}`, 500, null, true);

        const entry = JSON.parse(cur.text)[originalDoc.slug];
        if (!entry) throw new APIError(`${originalDoc.slug} is no longer in ${MODEL_STYLES_FILE}.`, 409, null, true);
        const merged = await mergePublish(req, 'models', originalDoc.id, { mode: 'Mode', styles: 'Styles' }, { ...originalDoc, ...data }, modelStyleFromEntry(originalDoc.slug, entry));
        Object.assign(data, merged);
        const mode = (merged.mode ?? 'keep') as 'keep' | 'swap';
        const styles = (merged.styles ?? []) as Array<{ style?: string | null }>;
        const { text, changed } = modelStylesJsonFromEdit(cur.text, originalDoc.slug, mode, styles);
        if (!changed) return data;
        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        try {
          data.fileSha = await store.write(MODEL_STYLES_FILE, text, cur.sha, `CMS: model ${originalDoc.slug}, by ${who}`);
        } catch (e) {
          if (e instanceof ConflictError) throw new APIError(`${e.message}. Re-import before editing.`, 409, null, true);
          throw e;
        }
        return data;
      },
    ],
  },
  fields: [
    siteField(SITE_OF.main),
    { name: 'slug', type: 'text', required: true, unique: true, index: true, admin: { readOnly: true } },
    { name: 'fileSha', type: 'text', required: true, admin: { hidden: true } },
    { name: 'mode', type: 'select', required: true, options: ['keep', 'swap'] },
    { name: 'styles', type: 'array', fields: [{ name: 'style', type: 'text' }] },
  ],
};
