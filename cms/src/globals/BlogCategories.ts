// The categories of the blog (CMS34): the names a post can have, in content/settings/blog-categories.json. No drafts: Save
// writes the file. The website shows a new name when a published post has it.
import { APIError, type GlobalConfig, type Payload } from 'payload';
import { isSuper, loggedIn, superOnly } from '../access/roles';
import { notSuper } from '../admin/plain';
import { ConflictError, contentStore } from '../cityPages/store';
import { CATEGORIES_FILE, categoriesOf, categoriesProblem, categoriesText } from '../contentTypes/posts';

const refuse = (message: string, status = 409) => new APIError(message, status, null, true);
const names = (rows: unknown): string[] => (Array.isArray(rows) ? rows.map((r) => String(r?.name ?? '').replace(/\s+/g, ' ').trim()) : []);

/** How many posts have this category, on the website or in a draft */
async function uses(payload: Payload, category: string): Promise<number> {
  const ask = { collection: 'posts', where: { category: { equals: category } }, pagination: false, depth: 0, overrideAccess: true, select: { path: true } } as const;
  const [published, drafts] = await Promise.all([payload.find({ ...ask, draft: false }), payload.find({ ...ask, draft: true })]);
  return new Set([...published.docs, ...drafts.docs].map((d) => d.id)).size;
}

export const BlogCategories: GlobalConfig = {
  slug: 'blog-categories',
  label: 'Blog categories',
  admin: {
    hidden: notSuper,
    group: 'Blog',
    hideAPIURL: true,
    description: 'The categories a blog post can have. Save puts a new one in the post form at once; the blog page shows it after a post with it is published. A category that a post uses cannot be removed or renamed.',
  },
  access: { read: loggedIn, update: superOnly },
  hooks: {
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data.categories === undefined) return data;
        if (!isSuper(req)) throw refuse('Only a super admin changes the categories.', 403);
        const loaded = names(originalDoc?.categories);
        if (!loaded.length) throw refuse('The categories have to be loaded from the website first (npm run import:all -- blog-categories).');
        const next = names(data.categories);
        const problem = categoriesProblem(next, loaded);
        if (problem) throw refuse(`Not saved. ${problem}`, 400);
        for (const gone of loaded.filter((c) => !next.includes(c))) {
          const n = await uses(req.payload, gone);
          if (n) throw refuse(`Not saved. “${gone}” is the category of ${n} ${n === 1 ? 'post' : 'posts'}, drafts included, so it cannot be removed or renamed. Give ${n === 1 ? 'that post' : 'those posts'} another category first.`, 400);
        }
        const store = contentStore();
        const file = await store.read(CATEGORIES_FILE);
        if (!file) throw refuse(`Missing ${CATEGORIES_FILE}`, 500);
        const text = categoriesText(next);
        if (text !== file.text) {
          if (categoriesText(loaded) !== categoriesText(categoriesOf(file.text))) throw refuse('Not saved: the categories were changed on the website after they were loaded here. Load them again (npm run import:all -- blog-categories), then make your change.');
          try {
            await store.write(CATEGORIES_FILE, text, file.sha, `CMS: blog categories, by ${(req.user as { name?: string } | null)?.name || 'a CMS user'}`);
          } catch (e) {
            if (e instanceof ConflictError) throw refuse('Not saved: someone changed the categories at the same moment. Save again.');
            throw e;
          }
        }
        return { ...data, categories: next.map((name, i) => ({ ...data.categories[i], name })) };
      },
    ],
  },
  fields: [
    { name: 'categories', label: 'Categories', labels: { singular: 'category', plural: 'categories' }, type: 'array', admin: { components: { RowLabel: '/components/PostFields#CategoryRow' } }, fields: [{ name: 'name', label: 'Name', type: 'text' }] },
  ],
};
