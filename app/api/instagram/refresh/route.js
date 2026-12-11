import { revalidateTag } from 'next/cache';

// Weekly Vercel cron: extends the long-lived Instagram token (valid 60 days) and refreshes the feed cache.
export async function GET(req) {
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.get('authorization') !== `Bearer ${secret}`) {
    return Response.json({ ok: false }, { status: 401 });
  }
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return Response.json({ ok: false, error: 'INSTAGRAM_ACCESS_TOKEN not set' }, { status: 200 });
  const res = await fetch(
    `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`,
    { cache: 'no-store' }
  );
  const json = await res.json().catch(() => ({}));
  try { revalidateTag('instagram', 'max'); } catch {}
  return Response.json({ ok: res.ok, expires_in: json.expires_in || null, sameToken: json.access_token ? json.access_token === token : null });
}
