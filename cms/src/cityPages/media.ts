import { APIError, type PayloadRequest } from 'payload';

/** The uploaded photo's address on the web and its alt text. Refused when only the CMS could show it. */
export async function mediaPhoto(media: unknown, req: PayloadRequest): Promise<{ url: string; alt: string }> {
  const id = media && typeof media === 'object' ? (media as { id: number }).id : (media as number);
  const m = await req.payload.findByID({ collection: 'media', id, req, overrideAccess: true });
  if (!m?.url || !/^https:\/\//.test(m.url))
    throw new APIError('This uploaded photo has no address the website can use: uploads need Vercel Blob or S3 (docs/cms.md). Paste a photo address instead.', 400, null, true);
  return { url: m.url, alt: m.alt ?? '' };
}

/** Resolve any `media` upload relation IDs in widget groups into `src` (and default `alt`). */
export async function resolveMediaUrls(node: unknown, req: PayloadRequest): Promise<void> {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) await resolveMediaUrls(item, req);
    return;
  }
  const obj = node as Record<string, unknown>;
  if ('media' in obj && obj.media) {
    const photo = await mediaPhoto(obj.media, req);
    obj.src = photo.url;
    if (!obj.alt && photo.alt) obj.alt = photo.alt;
    return;
  }
  for (const v of Object.values(obj)) await resolveMediaUrls(v, req);
}
