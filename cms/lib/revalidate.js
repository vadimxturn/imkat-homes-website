import { revalidatePath } from 'next/cache';

// Refresh the post page and the office's blog list feed after an edit.
export async function revalidatePost({ doc, previousDoc, req }) {
  try {
    const siteId = typeof doc.tenant === 'object' ? doc.tenant?.id : doc.tenant;
    const site = siteId ? await req.payload.findByID({ collection: 'sites', id: siteId, depth: 0 }) : null;
    const prefix = site?.pathPrefix || '';
    const paths = new Set([`${prefix}/${doc.slug}/`, `/cms-feed/${site?.slug || 'main'}/`]);
    if (previousDoc?.slug && previousDoc.slug !== doc.slug) paths.add(`${prefix}/${previousDoc.slug}/`);
    for (const p of paths) revalidatePath(p);
  } catch {
    // outside a Next.js request (seed scripts) there is nothing to revalidate
  }
  return doc;
}
