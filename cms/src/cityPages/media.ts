import type { PayloadRequest } from 'payload';

/** Resolve any `media` upload relation IDs in widget groups into `src` (and default `alt`). */
export async function resolveMediaUrls(node: unknown, req: PayloadRequest): Promise<void> {
  if (!node || typeof node !== 'object') return;
  if (Array.isArray(node)) {
    for (const item of node) await resolveMediaUrls(item, req);
    return;
  }
  const obj = node as Record<string, unknown>;
  if ('media' in obj && obj.media && typeof obj.media !== 'object') {
    const doc = await req.payload.findByID({ collection: 'media', id: obj.media as number | string, req });
    if (doc?.url) {
      obj.src = doc.url;
      if (!obj.alt && doc.alt) obj.alt = doc.alt;
    }
  } else if ('media' in obj && obj.media && typeof obj.media === 'object') {
    const m = obj.media as { url?: string; alt?: string };
    if (m.url) {
      obj.src = m.url;
      if (!obj.alt && m.alt) obj.alt = m.alt;
    }
  }
  for (const v of Object.values(obj)) {
    if (v && typeof v === 'object') await resolveMediaUrls(v, req);
  }
}
