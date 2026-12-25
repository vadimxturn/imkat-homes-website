// No Unpublish (CMS15). Publish writes the website's files; Unpublish only marked the entry as a draft in the CMS, and the
// page stayed online as it was. So its button is gone from every collection and global with drafts, and a request that
// does the same is refused. The Unpublish button of the lists has no option in Payload: custom.css hides it.
import { APIError, type CollectionBeforeOperationHook, type GlobalConfig, type Plugin, type Where } from 'payload';

type Save = { id?: number | string; where?: Where; draft?: boolean; data?: { _status?: string | null }; overrideAccess?: boolean };
/** The screens with the box “Take off the website” */
const TAKE_OFF = ['projects', 'events', 'posts'];
const refuse = (slug: string) =>
  new APIError(`Unpublish is switched off: it would not take the page off the website. ${TAKE_OFF.includes(slug) ? 'To do that, tick “Take off the website” and publish. ' : ''}To keep changes for later, use “Save draft”.`, 400, null, true);

/** A save that is no draft and does not publish either puts a draft in the place of the published entry */
const unpublishes = ({ draft, data }: Save) => !draft && data?._status !== 'published';

const collectionHook: CollectionBeforeOperationHook = async ({ args, collection, operation, req }) => {
  const save = args as Save;
  const as = { collection: collection.slug as 'posts', depth: 0, overrideAccess: save.overrideAccess ?? false, req } as const;
  let asked: Where;
  let status = save.data?._status;
  if (operation === 'update' && unpublishes(save)) asked = save.id === undefined ? (save.where ?? {}) : { id: { equals: save.id } };
  // the Versions screen restores a draft with "Restore as draft"; only a request can put it in the published one's place
  else if (operation === 'restoreVersion' && !save.draft) {
    const old = await req.payload.findVersionByID({ ...as, id: String(save.id) });
    status = old.version._status ?? 'draft';
    if (status === 'published') return args;
    asked = { id: { equals: old.parent } };
  } else return args;

  const { docs } = await req.payload.find({ ...as, where: { and: [asked, { _status: { equals: 'published' } }] }, select: { _status: true }, pagination: false });
  if (!docs.length) return args;
  // without a status the save keeps the one of the newest version
  const newest: Where = { and: [{ id: { in: docs.map((d) => d.id) } }, { _status: { equals: 'draft' } }] };
  if (status !== undefined || (await req.payload.find({ ...as, where: newest, draft: true, limit: 1 })).docs.length) throw refuse(collection.slug);
  return args;
};

const globalHook: NonNullable<NonNullable<GlobalConfig['hooks']>['beforeOperation']>[number] = async ({ args, global, operation, req }) => {
  const save = args as Save;
  const as = { slug: global.slug as 'site-settings', depth: 0, overrideAccess: save.overrideAccess ?? false, req } as const;
  let status = save.data?._status;
  if (operation === 'restoreVersion' && !save.draft) {
    const old = await req.payload.findGlobalVersionByID({ ...as, id: String(save.id) });
    status = old.version._status ?? 'draft';
    if (status === 'published') return args;
  } else if (operation !== 'update' || !unpublishes(save)) return args;

  // a role that may not update keeps its own access error instead of learning that Unpublish is off
  const canUpdate = as.overrideAccess || (global.access?.update ? Boolean(await global.access.update({ req, data: operation === 'update' ? save.data : { _status: status } })) : Boolean(req.user));
  if (!canUpdate) return args;

  const current = async (draft: boolean) => (await req.payload.findGlobal({ ...as, draft }))._status;
  if ((await current(false)) === 'published' && (status !== undefined || (await current(true)) === 'draft')) throw refuse(global.slug);
  return args;
};

const UnpublishButton = '/components/NoUnpublish#NoUnpublish';

export const noUnpublish: Plugin = (config) => ({
  ...config,
  collections: config.collections?.map((c) =>
    typeof c.versions === 'object' && c.versions.drafts
      ? {
          ...c,
          admin: { ...c.admin, components: { ...c.admin?.components, edit: { ...c.admin?.components?.edit, UnpublishButton } } },
          hooks: { ...c.hooks, beforeOperation: [...(c.hooks?.beforeOperation ?? []), collectionHook] },
        }
      : c,
  ),
  globals: config.globals?.map((g) =>
    typeof g.versions === 'object' && g.versions.drafts
      ? {
          ...g,
          admin: { ...g.admin, components: { ...g.admin?.components, elements: { ...g.admin?.components?.elements, UnpublishButton } } },
          hooks: { ...g.hooks, beforeOperation: [...(g.hooks?.beforeOperation ?? []), globalHook] },
        }
      : g,
  ),
});
