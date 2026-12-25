// An email to ALERT_EMAIL when something in the CMS breaks (CMS30). Connected as the `afterError` hook in payload.config.ts,
// which Payload runs for every error an address under /api answers with; saving, publishing and logging in all go there.
//   Sent for unexpected errors only: status 500 and above, or an error without a status. A refusal (400, 401, 403, 404,
//     409) is the CMS doing its work.
//   At most one email an hour for the same error. This is best effort: the times are kept in memory, Vercel runs several
//     instances that do not share it, and a new instance starts empty, so now and then a second email comes.
//   Nothing is sent without ALERT_EMAIL, RESEND_API_KEY and EMAIL_FROM.
//   Not covered: a CMS that cannot start (for example no database at the first request) and an error while a screen is drawn
//     on the server. Payload runs no hook then; Vercel's log has those.
import type { AfterErrorHook, PayloadRequest } from 'payload';

const HOUR = 60 * 60_000;
/** Vercel may stop an instance once it has answered, so the answer waits for the email, but never longer than this */
const TIME_LIMIT = 4_000;
const HIDDEN = '[hidden]';
/** When each error was last sent */
const sent = new Map<string, number>();

type Failure = { name?: unknown; message?: unknown; code?: unknown; status?: unknown; cause?: unknown };

/** Every text in a value: what the user sent */
function* texts(value: unknown): Generator<string> {
  if (typeof value === 'string') yield value;
  else if (value && typeof value === 'object') for (const v of Object.values(value)) yield* texts(v);
}

/** What must never be in the email, as it is known here: the settings that are secret, the user, and what they sent */
function* forbidden(req: PayloadRequest): Generator<string> {
  for (const [name, value] of Object.entries(process.env)) if (value && /SECRET|TOKEN|PASSWORD|KEY|DATABASE|POSTGRES/.test(name)) yield value;
  try {
    const url = new URL(process.env.DATABASE_URL ?? '');
    yield* [url.hostname, url.password, decodeURIComponent(url.password), decodeURIComponent(url.username)];
  } catch {}
  const user = req.user as { email?: string; name?: string } | null;
  if (user?.email) yield user.email;
  if (user?.name) yield user.name;
  yield* texts(req.data);
  yield* texts(req.query);
  try {
    yield* new URL(req.url ?? '').searchParams.values();
  } catch {}
}

/** The text without secrets and personal data. The known ones go first, then everything that looks like one. */
function clean(text: string, req: PayloadRequest): string {
  let out = text.slice(0, 4000);
  for (const value of forbidden(req)) if (value.length > 3 && out.includes(value)) out = out.replaceAll(value, HIDDEN);
  return out
    .replace(/\b[a-z][a-z0-9+.-]*:\/\/[^\s"'<>]+/gi, (link) => (/^https?:\/\/[^@]*$/i.test(link) ? link.replace(/[?#].*$/, '') : HIDDEN))
    .replace(/[^\s@"'<>()=:,]{1,100}@[^\s@"'<>(),]{1,100}/g, HIDDEN)
    .replace(/\beyJ[\w.=-]+/g, HIDDEN)
    // tokens and ids: 16 or more letters and digits in one run
    .replace(/[\w+=-]{16,}/g, (word) => ((word.match(/[A-Za-z0-9]{16,}/g) ?? []).some((run) => /\d/.test(run) && /[A-Za-z]/.test(run)) ? HIDDEN : word))
    .replace(/\b\d{1,3}(\.\d{1,3}){3}(:\d+)?\b/g, HIDDEN)
    .replace(/(?:[0-9a-f]{0,4}:){3,}[0-9a-f:.]*/gi, HIDDEN)
    .replace(/\+?\(?\d[\d\s().-]{8,}\d/g, HIDDEN)
    // a quoted value ('invalid input syntax for type integer: "..."', '"..." is not valid JSON'); names of tables stay
    .replace(/: ".*"/gs, `: "${HIDDEN}"`)
    .replace(/"(?![A-Za-z_][\w.]*")[^"]*"/g, `"${HIDDEN}"`);
}

/** What went wrong, in one line */
function describe(error: Failure, req: PayloadRequest): string {
  let e = error;
  let database = false;
  // the database driver puts the whole query, with every value in it, in the message; the reason is in the cause
  while (typeof e.message === 'string' && e.message.startsWith('Failed query')) {
    database = true;
    if (!e.cause || typeof e.cause !== 'object') return 'Database error';
    e = e.cause as Failure;
  }
  const code = typeof e.code === 'string' || typeof e.code === 'number' ? String(e.code) : '';
  const name = database ? 'Database error' : typeof e.name === 'string' && e.name ? e.name : 'Error';
  const message = typeof e.message === 'string' ? e.message : '';
  const all = clean(`${name}${code && ` ${code}`}${message && `: ${message}`}`, req).replace(/\s+/g, ' ').trim();
  return all.length > 500 ? `${all.slice(0, 500)}…` : all;
}

/** The path of an address, without what comes after "?" */
function pathOf(address: string | null | undefined, req: PayloadRequest): string {
  try {
    return clean(decodeURIComponent(new URL(address ?? '', 'http://cms').pathname), req).replace(/\s+/g, ' ').slice(0, 200);
  } catch {
    return 'not known';
  }
}

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function alert(error: Failure, req: PayloadRequest) {
  const to = (process.env.ALERT_EMAIL ?? '').split(',').map((a) => a.trim()).filter(Boolean);
  if (!to.length || !process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) return;
  if (typeof error?.status === 'number' && error.status < 500) return;

  const what = describe(error ?? {}, req);
  const now = Date.now();
  for (const [key, time] of sent) if (now - time >= HOUR) sent.delete(key);
  // the same error on another entry is the same error
  const key = what.replace(/\d+/g, '#');
  if (sent.has(key)) return;
  sent.set(key, now); // before the sending: more of the same may come meanwhile

  const screen = req.headers?.get('referer');
  const role = (req.user as { role?: string } | null)?.role;
  const text = [
    'Something went wrong in the IMKAT CMS.',
    '',
    `When: ${new Date(now).toLocaleString('en-US', { timeZone: 'America/Los_Angeles', dateStyle: 'medium', timeStyle: 'long' })} (${new Date(now).toISOString()})`,
    `Address: ${req.method ?? ''} ${pathOf(req.url, req)}`,
    `Screen: ${screen ? pathOf(screen, req) : 'not known'}`,
    `User's role: ${role ?? 'not logged in'}`,
    `Error: ${what}`,
    '',
    'The same error is not sent again for an hour. The full error is in the log of the CMS project in Vercel.',
  ].join('\n');

  let timer: ReturnType<typeof setTimeout> | undefined;
  const sending = req.payload
    .sendEmail({ to, subject: `IMKAT CMS error: ${what.slice(0, 100)}`, text, html: `<pre style="font: 14px/1.5 sans-serif; white-space: pre-wrap">${escape(text)}</pre>` })
    .catch((e: unknown) => {
      sent.delete(key); // not sent, so the next one may try again
      req.payload.logger.error(`Error email not sent: ${describe((e ?? {}) as Failure, req)}`);
    });
  await Promise.race([sending, new Promise((resolve) => (timer = setTimeout(resolve, TIME_LIMIT)))]);
  clearTimeout(timer);
}

export const alertOnError: AfterErrorHook = async ({ error, req }) => {
  try {
    await alert(error as Failure, req);
  } catch (e) {
    // whatever goes wrong here, the user gets the answer they would get without this file
    console.error('Error email not made:', e instanceof Error ? e.name : 'unknown');
  }
};
