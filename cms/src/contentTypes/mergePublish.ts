// Publishing one entry of a file that holds many (SEO Pages, Posts, Models). The file's git id cannot tell whether this
// entry changed, so each value is compared three ways: as it was loaded into the CMS (the published record), as the
// editor left it, and as the site has it now.
//   not touched by the editor          the site's value stays, also when it is newer than the CMS
//   touched, the site's value as loaded  the editor's value
//   touched, and changed on the site     refused, with the site's value
import { APIError, type PayloadRequest } from 'payload';
import { same } from '../cityPages/convert';

type Obj = Record<string, any>;

export function mergeValues(labels: Record<string, string>, loaded: Obj, edit: Obj, site: Obj): { values: Obj; clash: string[] } {
  const values: Obj = {};
  const clash: string[] = [];
  for (const k of Object.keys(labels)) {
    if (same(edit[k], loaded[k])) values[k] = same(site[k], loaded[k]) ? edit[k] : site[k];
    else if (same(site[k], loaded[k]) || same(site[k], edit[k])) values[k] = edit[k];
    else clash.push(k);
  }
  // a cleared text field comes as null: it is an empty value, not a missing one
  for (const k of Object.keys(values)) if (values[k] === null && typeof site[k] === 'string') values[k] = '';
  return { values, clash };
}

export async function mergePublish(req: PayloadRequest, collection: 'seo-pages' | 'posts' | 'models', id: number | string, labels: Record<string, string>, edit: Obj, site: Obj): Promise<Obj> {
  // without the draft: what was last imported or published
  const loaded = await req.payload.findByID({ collection, id, depth: 0, draft: false, overrideAccess: true, req });
  const { values, clash } = mergeValues(labels, loaded as Obj, edit, site);
  if (clash.length) {
    const now = clash.map((k) => `${labels[k]}${typeof site[k] === 'string' ? ` is now "${site[k]}"` : ''}`).join('; ');
    throw new APIError(`Not published, someone changed this on the website after it was loaded here: ${now}. Put the website's value in the field and publish, then make your change.`, 409, null, true);
  }
  return values;
}
