// The lock of a draft preview (docs/cms-preview.md). NOT part of the website: only scripts/preview/build.mjs copies it to
// the top folder, in the build of the preview project on Vercel. Never move it there by hand: it would run on every visit.
// It covers every address, files too. Without a good link everything is a 404.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { NextResponse, type NextRequest } from 'next/server';

export const config = { runtime: 'nodejs' };

/** Written in by build.mjs: the id of the preview this build shows */
const PREVIEW = '__PREVIEW_ID__';
const COOKIE = '__Host-imkat-preview';
const HEADERS = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  // tells the CMS that this preview is online (cms/src/preview/jobs.ts)
  'X-Imkat-Preview': PREVIEW,
};

/** "<end>.<signature>", as cms/src/preview/jobs.ts makes it: the moment it ends, or null */
function endOf(token: string | null | undefined): number | null {
  const secret = process.env.PREVIEW_SECRET;
  const parts = token?.match(/^(\d{13})\.([0-9a-f]{64})$/);
  if (!secret || secret.length < 32 || !parts) return null;
  const end = Number(parts[1]);
  const right = createHmac('sha256', secret).update(`${PREVIEW}.${end}`).digest();
  return end > Date.now() && timingSafeEqual(Buffer.from(parts[2]!, 'hex'), right) ? end : null;
}

const answer = (res: NextResponse, more: Record<string, string> = {}) => {
  for (const [name, value] of Object.entries({ ...HEADERS, ...more })) res.headers.set(name, value);
  return res;
};

export default function middleware(req: NextRequest) {
  const token = req.nextUrl.searchParams.get('preview');
  const end = endOf(token);
  if (end) {
    // the token goes from the address into a cookie, so no page, script or other site sees it
    const to = req.nextUrl.clone();
    to.searchParams.delete('preview');
    const res = NextResponse.redirect(to, 307);
    res.cookies.set(COOKIE, token!, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', expires: new Date(end) });
    return answer(res, { 'Referrer-Policy': 'no-referrer' });
  }
  if (!endOf(req.cookies.get(COOKIE)?.value)) {
    return answer(new NextResponse('This preview is not open to you, or its link has ended. Make a new one in the CMS.', { status: 404 }), { 'Content-Type': 'text/plain; charset=utf-8', 'Referrer-Policy': 'no-referrer' });
  }
  return answer(NextResponse.next());
}
