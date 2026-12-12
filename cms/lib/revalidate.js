import { revalidatePath } from 'next/cache';

const ROUTE = { posts: '', events: '/events', projects: '/project', cities: '/cities' };
const LISTS = { posts: [], events: ['/events/', '/open-event/'], projects: ['/adu-projects/', '/project/'], cities: ['/cities/', '/'] };

// After an edit: refresh the entry's page, its office's listing pages and the feeds.
export const revalidateEntry = (collection) => async ({ doc, previousDoc, req }) => {
  try {
    const siteId = typeof doc.tenant === 'object' ? doc.tenant?.id : doc.tenant;
    const site = siteId ? await req.payload.findByID({ collection: 'sites', id: siteId, depth: 0 }) : null;
    const prefix = site?.pathPrefix || '';
    const paths = new Set([`${prefix}${ROUTE[collection]}/${doc.slug}/`, `/cms-feed/${site?.slug || 'main'}/`]);
    if (previousDoc?.slug && previousDoc.slug !== doc.slug) paths.add(`${prefix}${ROUTE[collection]}/${previousDoc.slug}/`);
    for (const l of LISTS[collection]) paths.add(prefix + l);
    for (const p of paths) revalidatePath(p);
  } catch {
    // outside a Next.js request (imports) there is nothing to revalidate
  }
  return doc;
};

export const revalidatePost = revalidateEntry('posts');
