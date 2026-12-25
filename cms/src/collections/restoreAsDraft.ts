// "Restore as draft" saves a draft and nothing else (CMS41). Payload gives the hooks the old version as it was, with
// _status "published", and makes it a draft only after them, so Publish would write the website's file.
import type { CollectionConfig, GlobalConfig } from 'payload';

type Obj = Record<string, any>;
/** What the entry knows of the website's file: always as it is now, or the draft could not be published */
const OF_THE_FILE = ['fileSha', 'source', 'shas', 'sources'];
/** A field the user may not change: Payload took its value out, and left an empty object of a group. An empty field is null */
const takenOut = (v: unknown): boolean => v === undefined || (typeof v === 'object' && v !== null && !Array.isArray(v) && Object.values(v).every(takenOut));

/** The hooks of a collection that publishes: its own beforeChange hooks see a "Restore as draft" as a draft */
export const restoreAsDraft = (hooks: NonNullable<CollectionConfig['hooks']>): CollectionConfig['hooks'] => ({
  ...hooks,
  beforeOperation: [
    ...(hooks.beforeOperation ?? []),
    ({ args, operation, req }) => {
      if (operation === 'restoreVersion') req.context.restoringAsDraft = Boolean((args as { draft?: boolean }).draft);
      return args;
    },
  ],
  beforeChange: [
    ({ data, originalDoc, req }) => {
      if (!req.context.restoringAsDraft) return data;
      req.context.restoringAsDraft = false;
      // Payload would save the draft without those fields: they stay as they are now
      const kept = Object.entries((originalDoc ?? {}) as Obj).filter(([k]) => takenOut(data[k]) || OF_THE_FILE.includes(k));
      return { ...data, ...Object.fromEntries(kept), _status: 'draft' };
    },
    ...(hooks.beforeChange ?? []),
  ],
});

/** The same for a global: there Payload runs no beforeChange hook, but puts the draft in the place of the published one */
export const restoreGlobalAsDraft = (hooks: NonNullable<GlobalConfig['hooks']>): GlobalConfig['hooks'] => ({
  ...hooks,
  beforeOperation: [
    ...(hooks.beforeOperation ?? []),
    async ({ args, global, operation, req }) => {
      if (operation === 'restoreVersion' && args.draft) req.context.publishedGlobal = await req.payload.db.findGlobal({ slug: global.slug, req });
      return args;
    },
  ],
  afterChange: [
    async ({ doc, global, req }) => {
      const published = req.context.publishedGlobal as Obj | undefined;
      if (!published) return doc;
      req.context.publishedGlobal = undefined;
      const { db } = req.payload;
      const ofTheFile = Object.fromEntries(OF_THE_FILE.filter((k) => k in published).map((k) => [k, published[k]]));
      const { docs } = await db.findGlobalVersions<Obj>({ global: global.slug, where: { latest: { equals: true } }, limit: 1, pagination: false, req });
      const draft = docs[0]!;
      await db.updateGlobalVersion({ id: draft.id, global: global.slug, versionData: { ...draft, version: { ...draft.version, ...ofTheFile } } as never, req });
      await db.updateGlobal({ slug: global.slug, data: published, req });
      return { ...doc, ...ofTheFile };
    },
    ...(hooks.afterChange ?? []),
  ],
});
