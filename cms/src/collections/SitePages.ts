// Website pages (CMS9): the texts, links, photos and questions of the 183 pages drawn from content/live-pages/ (home,
// about, services, questions, contact, landing pages …), for the main site, Reno and the offices. Entries come from the
// files (npm run import:all -- site-pages); Publish writes the changed places into the page's own file.
// What is editable and how it is written: src/contentTypes/sitePages.ts. The screen: src/components/PageEditor.tsx.
import { APIError, type CollectionConfig, type Field, type PayloadRequest } from 'payload';
import { assertCanPublish, siteAccess } from '../access/roles';
import { SITE_OF, siteField, siteOfPath } from '../access/sites';
import { ConflictError, contentStore } from '../cityPages/store';
import { chainOf, fieldsOf, followerWithOwnLists, mergePlaces, outlineOf, PAGE_KINDS, pageText, pageWithValues, sitePageFromFamily, valueProblem, valuesOf, wholePage, type FamilyFile } from '../contentTypes/sitePages';
import { bySite, onWebsite, SUPER_ONLY } from '../admin/plain';

type Obj = Record<string, any>;
const refuse = (message: string, status = 409) => new APIError(message, status, null, true);

async function readFiles(files: string[]): Promise<FamilyFile[]> {
  return Promise.all(
    files.map(async (file) => {
      const f = await contentStore().read(file);
      if (!f) throw refuse(`The file of this page is missing (${file}).`, 500);
      return { file, sha: f.sha, text: f.text, page: JSON.parse(f.text) as Obj };
    }),
  );
}
const filesOf = (doc: Obj): string[] => [doc.file, ...((doc.followFiles as string[] | null) ?? [])];

/** Set by the import only: a request cannot point an entry at another file */
const fixed = (f: Field): Field => ({ ...f, access: { create: () => false, update: () => false } }) as Field;

/** The entries of the pages that follow this one show its new texts */
async function refreshFollowers(doc: Obj, req: PayloadRequest) {
  for (const { path } of (doc.followers ?? []) as { path: string }[]) {
    const { docs } = await req.payload.find({ collection: 'site-pages', where: { path: { equals: path } }, limit: 1, depth: 0, draft: true, overrideAccess: true, req });
    const f = docs[0] as Obj | undefined;
    // an unpublished draft stays as it is: its publish keeps the site's newer texts (mergePlaces)
    if (!f) continue;
    if (f._status !== 'draft') {
      const family = await readFiles(filesOf(f));
      const next = sitePageFromFamily(family, path, siteOfPath(path));
      await req.payload.update({ collection: 'site-pages', id: f.id, data: { outline: next.outline, values: next.values, fileSha: next.fileSha, _status: 'published' } as never, context: { importing: true }, depth: 0, overrideAccess: true, req });
    }
    await refreshFollowers(f, req);
  }
}

export const SitePages: CollectionConfig = {
  slug: 'site-pages',
  labels: { singular: 'Website page', plural: 'Website pages' },
  admin: {
    useAsTitle: 'name',
    group: 'Pages',
    defaultColumns: ['name', 'path', 'kind', 'franchise', '_status', 'updatedAt'],
    listSearchableFields: ['name', 'path'],
    description: 'Home, About, Services, Contact, FAQ and the other pages. Change their texts, links, photos and questions.',
    preview: (doc) => onWebsite(doc.path),
    baseFilter: bySite(),
    pagination: { defaultLimit: 25 },
  },
  defaultSort: 'path',
  versions: { drafts: true },
  access: siteAccess(),
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        assertCanPublish(req, originalDoc);
        const edit = (data.values ?? originalDoc.values) as Obj;
        if (typeof edit !== 'object' || Array.isArray(edit)) throw refuse('The texts of the page are missing.', 400);

        const family = await readFiles(filesOf(originalDoc));
        const chain = chainOf(family, originalDoc.path).map((f) => f.page);
        const outline = outlineOf(chain);
        const loaded = (await req.payload.findByID({ collection: 'site-pages', id: originalDoc.id, depth: 0, draft: false, overrideAccess: true, req })) as Obj;
        const { values, clash, gone } = mergePlaces(loaded.values ?? {}, edit, valuesOf(outline));
        const fields = fieldsOf(outline);
        const nameOf = (at: string) => {
          const f = fields.find((x) => x.at === at);
          return f ? `${f.section}, ${f.group ? `${f.group}, ` : ''}${f.label}${typeof f.now === 'string' ? ` (now “${f.now.replace(/<[^>]+>/g, ' ').trim().slice(0, 120)}”)` : ''}` : at;
        };
        if (clash.length) throw refuse(`Not published, someone changed this on the website after it was loaded here: ${clash.map(nameOf).join('; ')}. Put the website's text in the field and publish, then make your change.`);
        if (gone.length) throw refuse('Not published: a part you changed is no longer on this page. Ask the super admin to load the page again.');
        for (const f of fields) {
          if (JSON.stringify(values[f.at]) === JSON.stringify(f.now)) continue;
          const problem = valueProblem(f, values[f.at], originalDoc.path);
          if (problem) throw refuse(`Not published. ${f.section}: ${f.group ? `${f.group}, ` : ''}${f.label} ${problem}.`, 400);
        }

        const { page, changed } = pageWithValues(chain, values);
        if (changed.length) {
          const store = contentStore();
          const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
          try {
            if (changed.some((f) => f.kind === 'questions')) {
              const after = wholePage([page, ...chain.slice(1)]);
              for (const { file, path } of (originalDoc.followers ?? []) as { file: string; path: string }[]) {
                const [f] = await readFiles([file]);
                const next = followerWithOwnLists(f!.page, wholePage(chain), after);
                if (next) await store.write(file, pageText(next, f!.text), f!.sha, `CMS: ${path} keeps its own questions, by ${who}`);
              }
            }
            data.fileSha = await store.write(family[0]!.file, pageText(page, family[0]!.text), family[0]!.sha, `CMS: ${originalDoc.path}, by ${who}`);
          } catch (e) {
            if (e instanceof ConflictError) throw refuse('Not published: someone published this page at the same moment. Publish again.');
            throw e;
          }
        }
        data.outline = outlineOf([page, ...chain.slice(1)]);
        data.values = valuesOf(data.outline as never);
        // on req: the reads above replaced its context, so `context` is no longer the one afterChange gets
        req.context.pageWritten = changed.length > 0;
        return data;
      },
    ],
    afterChange: [
      async ({ doc, req }) => {
        if (req.context.pageWritten) await refreshFollowers(doc, req);
        return doc;
      },
    ],
  },
  fields: [
    { name: 'values', type: 'json', label: false, admin: { components: { Field: '/components/PageEditor#PageEditor' } } },
    siteField(SITE_OF.byPath),
    fixed({ name: 'name', type: 'text', required: true, admin: { hidden: true } }),
    fixed({ name: 'path', label: 'Page address', type: 'text', required: true, unique: true, index: true, admin: { readOnly: true, position: 'sidebar' } }),
    fixed({ name: 'kind', label: 'Kind of page', type: 'select', options: PAGE_KINDS, admin: { readOnly: true, position: 'sidebar' } }),
    fixed({ name: 'follows', label: 'Follows the main page', type: 'text', admin: { readOnly: true, position: 'sidebar', condition: (d) => Boolean(d?.follows) } }),
    fixed({ name: 'file', type: 'text', required: true, admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } }),
    fixed({ name: 'followFiles', type: 'json', admin: { hidden: true } }),
    fixed({ name: 'followers', type: 'json', admin: { hidden: true } }),
    fixed({ name: 'outline', type: 'json', admin: { hidden: true } }),
    fixed({ name: 'fileSha', type: 'text', admin: { hidden: true } }),
  ],
};
