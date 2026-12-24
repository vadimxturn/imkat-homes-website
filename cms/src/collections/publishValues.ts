// Publishing an entry of contentTypes/valueTypes.ts: read its files from the website, keep what was changed there since
// (mergeValues), check the values, write the files that differ.
import { APIError, type CollectionBeforeChangeHook, type Field, type PayloadRequest } from 'payload';
import { assertCanPublish } from '../access/roles';
import { mediaPhoto } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { mergeValues } from '../contentTypes/mergePublish';
import { cleanValues, type Obj, type ValueType } from '../contentTypes/valueTypes';

const refuse = (why: string, status = 409) => new APIError(why, status, null, true);
/**
 * Set by the import only: a request cannot point an entry at another page. The value a request sends is dropped; on a
 * normal save Payload then puts the entry's own value back, but not on Restore. Without allowing Restore through
 * access control and keeping the stored value in beforeValidate, required fields are empty and Restore fails 400.
 */
export const fixed = <F extends Field & { name: string }>(f: F): F =>
  ({
    ...f,
    access: { create: () => false, update: ({ req }) => Boolean(req.context?.isRestoringVersion) },
    hooks: {
      ...('hooks' in f && f.hooks ? f.hooks : {}),
      beforeValidate: [
        ...('hooks' in f && f.hooks?.beforeValidate ? f.hooks.beforeValidate : []),
        ({ originalDoc, value }) => ((originalDoc as Obj | undefined)?.id && f.name in (originalDoc as Obj) ? (originalDoc as Obj)[f.name] : value),
      ],
    },
  }) as F;

/** An uploaded photo ("photoMedia") takes the place of the address beside it ("photo"), also inside lists */
async function useUploads(node: unknown, req: PayloadRequest): Promise<void> {
  if (Array.isArray(node)) for (const row of node) await useUploads(row, req);
  else if (node && typeof node === 'object')
    for (const [k, v] of Object.entries(node as Obj)) {
      if (!k.endsWith('Media')) { if (Array.isArray(v)) await useUploads(v, req); continue; }
      if (v) (node as Obj)[k.slice(0, -5)] = (await mediaPhoto(v, req)).url;
      (node as Obj)[k] = null;
    }
}

export async function filesOf(type: ValueType, doc: Obj) {
  return Promise.all(
    type.files(doc).map(async (name) => {
      const f = await contentStore().read(name);
      if (!f) throw refuse(`The file of this entry is missing (${name}).`, 500);
      return f;
    }),
  );
}

export const publishValues =
  (type: ValueType): CollectionBeforeChangeHook =>
  async ({ data, originalDoc, req, context }) => {
    if (context.importing || data._status !== 'published' || !originalDoc?.id) return data;
    assertCanPublish(req, originalDoc);
    await useUploads(data, req);

    const files = await filesOf(type, originalDoc);
    const texts = files.map((f) => f.text);
    const site = type.read(texts, originalDoc);
    if (!site) throw refuse('This entry is no longer on the website. Ask the super admin to load the list again.');
    const loaded = (await req.payload.findByID({ collection: type.slug, id: originalDoc.id, depth: 0, draft: false, overrideAccess: true, req })) as Obj;
    const { values, clash } = mergeValues(type.labels, cleanValues(type, loaded), cleanValues(type, { ...originalDoc, ...data }), site);
    if (clash.length) {
      const now = clash.map((k) => `${type.labels[k]}${typeof site[k] === 'string' ? ` is now "${site[k]}"` : ''}`).join('; ');
      throw refuse(`Not published, someone changed this on the website after it was loaded here: ${now}. Put the website's value in the field and publish, then make your change.`);
    }
    const why = type.problem(values, originalDoc, site);
    if (why) throw refuse(`Not published. ${why}`, 400);

    const next = type.write(texts, originalDoc, values);
    const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
    let written = 0;
    for (const [i, f] of files.entries()) {
      if (next[i] === f.text) continue;
      try {
        await contentStore().write(f.path, next[i]!, f.sha, `CMS: ${type.slug} ${originalDoc.key}, by ${who}`);
        written++;
      } catch (e) {
        if (e instanceof ConflictError) throw refuse(`${written ? 'Only a part was published' : 'Not published'}: someone published at the same moment. Publish again.`);
        throw e;
      }
    }
    return { ...data, ...type.read(next, originalDoc) };
  };
