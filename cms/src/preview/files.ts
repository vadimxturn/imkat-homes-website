// What Publish would write for a draft, without writing it (docs/cms-preview.md). The collection's own beforeChange hooks
// run, the same ones as for the Publish button, with a store that keeps the files (captureWrites in cityPages/store.ts).
import { APIError, type PayloadRequest } from 'payload';
import { captureWrites } from '../cityPages/store';

type Obj = Record<string, any>;
export type PreviewSlug = 'projects' | 'posts' | 'site-pages';
export interface PreviewFile { path: string; text: string }
export interface DraftFiles { path: string; savedAt: string; files: PreviewFile[] }

const refuse = (why: string, status = 400) => new APIError(why, status, null, true);
/** Only data files of the website: a preview never brings code into the build. scripts/preview/build.mjs checks it again */
export const isContentFile = (file: string) => /^content\/(?:[A-Za-z0-9_-][A-Za-z0-9._-]*\/)*[A-Za-z0-9_-][A-Za-z0-9._-]*\.(?:json|html)$/.test(file);

/** The newest saved version, as far as this user may read it */
export async function draftOf(req: PayloadRequest, collection: PreviewSlug, id: string | number): Promise<Obj> {
  return (await req.payload.findByID({ collection, id, draft: true, depth: 0, overrideAccess: false, user: req.user })) as Obj;
}

export async function draftFiles(req: PayloadRequest, collection: PreviewSlug, id: string | number): Promise<DraftFiles> {
  const doc = await draftOf(req, collection, id);
  // the date of a post belongs to its own publish: a preview neither needs nor changes it
  const draft = (): Obj => ({ ...structuredClone(doc), ...(collection === 'posts' && { publishAt: null }) });
  // a request of its own: the hooks leave notes on `context` for the afterChange hooks, which do not run here
  const own = { ...req, payload: req.payload, user: req.user, headers: req.headers, context: {}, transactionID: undefined } as unknown as PayloadRequest;
  const config = req.payload.collections[collection].config;
  const files = await captureWrites(async () => {
    let data: Obj = { ...draft(), _status: 'published' };
    const originalDoc = draft();
    for (const hook of config.hooks.beforeChange ?? []) {
      data = ((await hook({ collection: config, context: own.context, data, operation: 'update', originalDoc, req: own } as never)) as Obj | undefined) ?? data;
    }
  });
  if (!files.size) throw refuse('Nothing to preview: this draft is the same as the page on the website.');
  const wrong = [...files.keys()].find((f) => !isContentFile(f));
  if (wrong) throw new Error(`The preview of ${collection} ${id} would change ${wrong}, which is not a content file.`);
  return { path: (doc.wpPath ?? doc.path) as string, savedAt: String(doc.updatedAt), files: [...files].map(([path, text]) => ({ path, text })) };
}
