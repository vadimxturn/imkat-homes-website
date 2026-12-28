// The preview builds (docs/cms-preview.md): one at a time, because a second call of the Deploy Hook stops the first build.
//   draft-preview             the build that waits or runs, with its files until the build has taken them
//   draft-preview:<entry>     the newest preview of an entry, for its button
// Both are in Payload's own key-value table (payload_kv), which no request can read.
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { APIError, type Payload } from 'payload';
import type { DraftFiles, PreviewFile } from './files';

const MINUTE = 60_000;
/** A link works this long */
export const LINK_LIFE = 24 * 60 * MINUTE;
/** A build that has not answered after this long has failed */
const LONGEST_BUILD = 15 * MINUTE;
const SLOT = 'draft-preview';

type State = 'waiting' | 'building' | 'built' | 'ready' | 'failed';
interface Job { id: string; entry: string; state: State; path: string; savedAt: string; startedAt: number; end: number; host?: string }
type Slot = Job & { files?: PreviewFile[] };
const entryKey = (entry: string) => `${SLOT}:${entry}`;

const secret = () => (process.env.PREVIEW_SECRET && process.env.PREVIEW_SECRET.length >= 32 ? process.env.PREVIEW_SECRET : null);
const hook = () => (/^https:\/\/api\.vercel\.com\/v1\/integrations\/deploy\/[\w-]+\/[\w-]+$/.test(process.env.PREVIEW_DEPLOY_HOOK ?? '') ? process.env.PREVIEW_DEPLOY_HOOK! : null);
/** Without both settings the button is not there and nothing changes */
export const previewOn = () => Boolean(secret() && hook());

const same = (a: string, b: string) => {
  const hash = (s: string) => createHash('sha256').update(s).digest();
  return timingSafeEqual(hash(a), hash(b));
};
/** The signature the lock of the preview checks (scripts/preview/middleware.ts) */
export const signature = (key: string, job: string, end: number) => createHmac('sha256', key).update(`${job}.${end}`).digest('hex');

const running = (job: Job | null, now = Date.now()) => Boolean(job && (job.state === 'waiting' || job.state === 'building') && now - job.startedAt < LONGEST_BUILD);

async function keep(payload: Payload, slot: Slot) {
  const { files: _files, ...job } = slot;
  await payload.kv.set(SLOT, slot);
  await payload.kv.set(entryKey(slot.entry), job);
}

export async function startPreview(payload: Payload, entry: string, draft: DraftFiles): Promise<void> {
  if (!previewOn()) throw new APIError('Previews are switched off in this CMS.', 400, null, true);
  if (running(await payload.kv.get<Slot>(SLOT))) throw new APIError('Another preview is being made. Try again in about three minutes.', 409, null, true);
  const now = Date.now();
  const slot: Slot = { id: randomBytes(12).toString('hex'), entry, state: 'waiting', path: draft.path, savedAt: draft.savedAt, startedAt: now, end: now + LINK_LIFE, files: draft.files };
  await keep(payload, slot);
  // never the address in an error: whoever has it can start builds
  const ok = await fetch(hook()!, { method: 'POST', signal: AbortSignal.timeout(10_000) }).then((r) => r.ok, () => false);
  if (ok) return;
  await keep(payload, { ...slot, state: 'failed', files: undefined });
  throw new APIError('The preview could not be started: Vercel did not answer. Try again.', 502, null, true);
}

export interface PreviewState { state: 'none' | 'making' | 'ready' | 'failed'; link?: string; end?: number; savedAt?: string; startedAt?: number }

/** The newest preview of an entry. `savedAt`: the draft it shows */
export async function previewState(payload: Payload, entry: string): Promise<PreviewState> {
  const key = secret();
  const job = await payload.kv.get<Job>(entryKey(entry));
  if (!key || !job || job.end < Date.now()) return { state: 'none' };
  const about = { savedAt: job.savedAt, startedAt: job.startedAt };
  if (job.state === 'failed') return { state: 'failed', ...about };
  if (job.state === 'waiting' || job.state === 'building') return { state: running(job) ? 'making' : 'failed', ...about };
  if (job.state === 'built') {
    // Vercel puts it online some seconds after the build; its lock then answers with the preview's id
    const up = await fetch(`https://${job.host}/`, { redirect: 'manual', cache: 'no-store', signal: AbortSignal.timeout(4_000) }).then((r) => r.headers.get('x-imkat-preview') === job.id, () => false);
    if (!up) return { state: Date.now() - job.startedAt < LONGEST_BUILD ? 'making' : 'failed', ...about };
    await payload.kv.set(entryKey(entry), { ...job, state: 'ready' });
  }
  return { state: 'ready', link: `https://${job.host}${job.path}?preview=${job.end}.${signature(key, job.id, job.end)}`, end: job.end, ...about };
}

const NO_STORE = { 'Cache-Control': 'private, no-store' };
/**
 * For the preview's build on Vercel (scripts/preview/), with PREVIEW_SECRET:
 *   GET                                   { waiting }: whether a build has something to do
 *   POST { action: 'take' }               the waiting preview's id and files, once
 *   POST { action: 'built', id, host }    where it will be; { action: 'failed', id }
 */
export async function buildRequest(payload: Payload, request: Request): Promise<Response> {
  const key = secret();
  const answer = (body: object, status = 200) => Response.json(body, { status, headers: NO_STORE });
  if (!key || !same(request.headers.get('authorization') ?? '', `Bearer ${key}`)) return answer({ message: 'Not allowed.' }, 401);
  const slot = await payload.kv.get<Slot>(SLOT);
  const waiting = slot?.state === 'waiting' && running(slot);
  if (request.method === 'GET') return answer({ waiting });
  const body = ((await request.json().catch(() => null)) ?? {}) as { action?: string; id?: string; host?: string };
  if (body.action === 'take') {
    if (!slot || !waiting) return answer({ message: 'No preview is waiting.' }, 404);
    const { files, ...job } = slot;
    await keep(payload, { ...job, state: 'building' });
    return answer({ id: job.id, files });
  }
  if (!slot || slot.state !== 'building' || slot.id !== body.id) return answer({ message: 'This preview is not being built.' }, 409);
  if (body.action === 'failed') await keep(payload, { ...slot, state: 'failed' });
  else if (body.action === 'built' && /^[a-z0-9-]+\.vercel\.app$/.test(body.host ?? '')) await keep(payload, { ...slot, state: 'built', host: body.host });
  else return answer({ message: 'Not understood.' }, 400);
  return answer({ ok: true });
}
