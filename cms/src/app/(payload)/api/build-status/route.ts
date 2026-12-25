// The state of the website's newest build, for the home screen (CMS26): { state, time } or { state: null } when it is
// not known. Vercel writes it as the "Vercel" status on the newest commit of the website's branch; it is read here, on
// the server, so the GitHub token never reaches the browser. Only for logged-in users.
import config from '@payload-config';
import { getPayload } from 'payload';

export const dynamic = 'force-dynamic';

type Build = { state: 'building' | 'live' | 'failed'; time: string } | { state: null };
const UNKNOWN: Build = { state: null };
const STATES: Record<string, 'building' | 'live' | 'failed'> = { pending: 'building', success: 'live', failure: 'failed', error: 'failed' };

const MINUTE = 60_000;
/** All open home screens share one answer for this long */
const KEEP = 10_000;
/** For both GitHub requests together */
const TIME_LIMIT = 4_000;
/** Vercel writes its first status seconds after a commit; without one after this long, no build is coming */
const WAIT_FOR_STATUS = 10 * MINUTE;
/** Vercel stops a build after 45 minutes: a longer "pending" is not a running build */
const LONGEST_BUILD = 60 * MINUTE;

async function readBuild(): Promise<Build> {
  const { GITHUB_TOKEN, GITHUB_REPO, GITHUB_BRANCH } = process.env;
  if (!GITHUB_TOKEN || !GITHUB_REPO) return UNKNOWN;
  const signal = AbortSignal.timeout(TIME_LIMIT);
  const api = async (path: string) => {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_REPO}/${path}`, {
      headers: { Authorization: `Bearer ${GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' },
      cache: 'no-store',
      signal,
    });
    if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
    return res.json();
  };
  const youngerThan = (time: string, limit: number) => Date.now() - Date.parse(time) < limit;
  try {
    const commit = (await api(`commits/${encodeURIComponent(GITHUB_BRANCH || 'main')}/status?per_page=100`)) as {
      sha: string;
      statuses: { context: string; state: string; updated_at: string }[];
    };
    const vercel = commit.statuses.find((s) => s.context === 'Vercel');
    if (vercel) {
      const state = STATES[vercel.state];
      if (!state || (state === 'building' && !youngerThan(vercel.updated_at, LONGEST_BUILD))) return UNKNOWN;
      return { state, time: vercel.updated_at };
    }
    // just published: the build starts in a moment
    const { committer } = (await api(`git/commits/${commit.sha}`)) as { committer: { date: string } };
    return youngerThan(committer.date, WAIT_FOR_STATUS) ? { state: 'building', time: committer.date } : UNKNOWN;
  } catch (e) {
    // the reason only: never the request, which carries the token
    console.warn(`Website build state not read: ${e instanceof Error && e.message.startsWith('GitHub answered') ? e.message : 'GitHub not reachable or too slow'}`);
    return UNKNOWN;
  }
}

let kept: { until: number; build: Promise<Build> } | undefined;
function newestBuild(): Promise<Build> {
  if (!kept || kept.until < Date.now()) kept = { until: Date.now() + KEEP, build: readBuild() };
  return kept.build;
}

export async function GET(request: Request) {
  const headers = { 'Cache-Control': 'private, no-store' };
  const payload = await getPayload({ config });
  const { user } = await payload.auth({ headers: request.headers });
  if (!user) return Response.json({ message: 'Please log in.' }, { status: 401, headers });
  return Response.json(await newestBuild(), { headers });
}
