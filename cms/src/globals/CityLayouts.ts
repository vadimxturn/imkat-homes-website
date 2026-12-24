// Shared city-page layout defaults (content/city-pages/layouts/<id>.json).
// Editing a layout updates every city page using that layout unless overridden on the page.
import { APIError, type GlobalConfig } from 'payload';
import { isSuper, loggedIn, superOnly } from '../access/roles';
import { LAYOUT_LABEL, LAYOUTS, editToLayout, layoutKey, stringify, type LayoutFile } from '../cityPages/convert';
import { layoutSectionTabs } from '../cityPages/fields';
import { resolveMediaUrls } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { notSuper } from '../admin/plain';
import { restoreGlobalAsDraft } from '../collections/restoreAsDraft';

export const layoutFile = (id: string) => `content/city-pages/layouts/${id}.json`;

export const CityLayouts: GlobalConfig = {
  slug: 'city-layouts',
  label: 'City Layout Defaults',
  admin: {
    hidden: notSuper,
    group: 'Pages',
    description: 'Shared defaults for each city page layout (content/city-pages/layouts/*.json). Publish writes the changed layout file(s).',
  },
  versions: { drafts: true },
  // shared by every site: the super admin's
  access: { read: loggedIn, readVersions: superOnly, update: superOnly },
  hooks: restoreGlobalAsDraft({
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published') return data;
        if (!isSuper(req)) throw new APIError('Only a super admin publishes this.', 403, null, true);

        const store = contentStore();
        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        const shas: Record<string, string> = { ...(originalDoc?.shas ?? {}), ...(data.shas ?? {}) };
        const sources: Record<string, string> = { ...(originalDoc?.sources ?? {}), ...(data.sources ?? {}) };

        for (const id of LAYOUTS) {
          const lk = layoutKey(id);
          const edit = data[lk] ?? originalDoc?.[lk];
          const source = sources[id];
          const sha = shas[id];
          if (!source || !sha || !edit) continue;
          await resolveMediaUrls(edit, req);
          const parsed = JSON.parse(source) as LayoutFile;
          const { layout: next, changed } = editToLayout(id, parsed, edit);
          if (!changed.length) continue;
          const text = stringify(next);
          try {
            shas[id] = await store.write(layoutFile(id), text, sha, `CMS: layout ${id} (${changed.join(', ')}), by ${who}`);
            sources[id] = text;
          } catch (e) {
            if (e instanceof ConflictError) throw new APIError(`${e.message}. Re-import before editing.`, 409, null, true);
            throw e;
          }
        }
        data.shas = shas;
        data.sources = sources;
        return data;
      },
    ],
  }),
  fields: [
    { name: 'shas', type: 'json', admin: { hidden: true } },
    { name: 'sources', type: 'json', admin: { hidden: true } },
    {
      type: 'tabs',
      tabs: LAYOUTS.map((id) => ({
        label: LAYOUT_LABEL[id] ?? id,
        fields: [{ name: layoutKey(id), label: false, type: 'group', fields: [layoutSectionTabs(id)] }],
      })),
    },
  ],
};
