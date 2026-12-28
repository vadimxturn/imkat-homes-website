// A global that is one file of the website (CMS31: the menus, the redirects). Publish writes that file and nothing else,
// based on the id it had when it was loaded; Save Draft only stores the draft.
import { APIError, type Field, type GlobalConfig, type PayloadRequest } from 'payload';
import { isSuper, superOnly } from '../access/roles';
import { notSuper } from '../admin/plain';
import { ConflictError, contentStore } from '../cityPages/store';
import { restoreGlobalAsDraft } from '../collections/restoreAsDraft';
import { websiteAddresses, type WebsiteAddresses } from '../contentTypes/websiteAddresses';

type Obj = Record<string, any>;
export const refuse = (message: string, status = 409) => new APIError(message, status, null, true);

/** The addresses of the website; what is off the website is known here, not in one of the files read for it */
export async function addressesNow(req: PayloadRequest): Promise<WebsiteAddresses> {
  const lists = { posts: '/blog/', projects: '/adu-projects/', events: '/events/' } as const;
  const off = await Promise.all(Object.entries(lists).map(async ([collection, list]) => {
    const { docs } = await req.payload.find({ collection: collection as keyof typeof lists, where: { hidden: { equals: true } }, draft: false, pagination: false, depth: 0, overrideAccess: true, req });
    return (docs as Obj[]).map((d) => {
      const reno = d.site === 'reno' ? '/reno' : '';
      return { path: d.path ?? `${reno}/${collection === 'projects' ? 'project' : 'events'}/${d.slug}/`, list: `${reno}${list}` };
    });
  }));
  return websiteAddresses(contentStore(), off.flat());
}

interface OwnFile {
  slug: string;
  label: string;
  description: string;
  file: string;
  /** The part of npm run import:all that loads it */
  part: string;
  fields: Field[];
  preview?: () => string | null;
  /** The values as they are stored, from what the form or a request sent */
  tidy(data: Obj, source: string): void;
  /** The file with the values of `data`; throws refuse(why, 400) */
  text(data: Obj, now: string, req: PayloadRequest): Promise<string>;
}

export const fileGlobal = (g: OwnFile): GlobalConfig => ({
  slug: g.slug,
  label: g.label,
  admin: { hidden: notSuper, group: 'Settings', hideAPIURL: true, description: g.description, ...(g.preview && { preview: g.preview }) },
  versions: { drafts: true },
  access: { read: superOnly, readVersions: superOnly, update: superOnly },
  hooks: restoreGlobalAsDraft({
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing) return data;
        if (!isSuper(req)) throw refuse('Only a super admin changes this.', 403);
        const again = `Load it again (npm run import:all -- ${g.part}), then make your change.`;
        if (!originalDoc?.fileSha) throw refuse(`Not saved: this was not loaded from the website yet. ${again}`);
        // what the form was opened with; another tab published since. A draft of it could never be published
        if ((data.fileSha ?? originalDoc.fileSha) !== originalDoc.fileSha) throw refuse('Not saved: this was published after you opened it here. Open the page again to see it, then make your change.');
        Object.assign(data, { fileSha: originalDoc.fileSha, source: originalDoc.source });
        g.tidy(data, originalDoc.source);
        if ((data._status ?? originalDoc._status) !== 'published') return data;

        const store = contentStore();
        const now = await store.read(g.file);
        if (!now) throw refuse(`Missing ${g.file}`, 500);
        if (now.sha !== originalDoc.fileSha) throw refuse(`Not published: ${g.file} was changed on the website after it was loaded here. ${again}`);
        const next = { ...originalDoc, ...data };
        const text = await g.text(next, now.text, req);
        for (const k of Object.keys(data)) data[k] = next[k];
        if (text === now.text) return data;
        try {
          data.fileSha = await store.write(g.file, text, now.sha, `CMS: ${g.label}, by ${(req.user as { name?: string } | null)?.name || 'a CMS user'}`);
        } catch (e) {
          if (e instanceof ConflictError) throw refuse(`Not published: someone changed ${g.file} at the same moment. ${again}`);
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
    ...g.fields,
  ],
});
