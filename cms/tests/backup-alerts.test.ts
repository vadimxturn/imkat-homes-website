// Started by backup-alerts.mjs, in two steps: "seed" puts a user in the database that is copied; "alerts" runs on the
// restored copy: that user can log in there, and errors send the right emails. Resend is a stub: no email leaves here.
import { handleEndpoints, getPayload } from 'payload';
import { sql } from '@payloadcms/db-postgres';
import config from '@payload-config';
import { alertOnError } from '../src/alerts';
import { isLocalDb } from '../src/localDb';

if (!isLocalDb() || !/\/imkat_cms_tests_\w+$/.test(process.env.DATABASE_URL ?? '')) {
  console.error('Start the tests with "npm test".');
  process.exit(2);
}
const email = 'private.person@example.test';
const name = 'Private Person';
const password = process.env.TEST_LOGIN!;
const payload = await getPayload({ config });
payload.logger.level = 'silent';
if (process.env.TEST_STEP === 'seed') {
  await payload.create({ collection: 'users', data: { name, email, password, role: 'super_admin' } as never, overrideAccess: true });
  process.exit(0);
}

let failed = 0;
let checks = 0;
function check(what: string, good: unknown, found?: unknown) {
  checks++;
  if (good) return;
  failed++;
  console.log(`  FAILED  ${what}\n          found: ${(typeof found === 'string' ? found : JSON.stringify(found) ?? '').slice(0, 800)}`);
}

type Mail = { to: string[] | string; from: string; subject: string; text: string; html: string };
let mails: Mail[] = [];
let answer: () => Promise<Response> = async () => Response.json({ id: 'stub' });
const realFetch = globalThis.fetch;
globalThis.fetch = async (input, init) => {
  const address = String(input instanceof Request ? input.url : input);
  if (address !== 'https://api.resend.com/emails') return realFetch(input, init);
  mails.push(JSON.parse(String(init?.body)));
  return answer();
};
const taken = () => mails.splice(0);

let token = '';
async function api(method: string, url: string, body?: object) {
  const from = Date.now();
  const res = await handleEndpoints({
    config,
    request: new Request(`http://localhost/api${url}`, {
      method,
      headers: { 'content-type': 'application/json', cookie: 'other=cookie-value-secret', referer: 'http://localhost/admin/collections/posts/7?note=private-note', ...(token && { authorization: `JWT ${token}` }) },
      ...(body && { body: JSON.stringify(body) }),
    }),
  });
  return { status: res.status, text: await res.text(), ms: Date.now() - from };
}
const rename = (from: string, to: string) => payload.db.drizzle.execute(sql.raw(`ALTER TABLE "${from}" RENAME TO "${to}"`));

// ---- the restored copy works
const login = await api('POST', '/users/login', { email, password });
token = JSON.parse(login.text).token ?? '';
check('the user of the copied database logs in on the restored one', login.status === 200 && token, login);

// ---- normal refusals send nothing
const normal: [number, Awaited<ReturnType<typeof api>>][] = [
  [400, await api('POST', '/users', { email: 'x@example.test', password: 'short' })],
  [401, await api('POST', '/users/login', { email, password: 'wrong password' })],
  [404, await api('GET', '/posts/999999')],
];
const own = token;
token = '';
normal.push([403, await api('POST', '/users', { email: 'x@example.test', password: 'long enough password' })]);
token = own;
for (const [status, got] of normal) check(`a ${status} is answered as ${status}`, got.status === status, got);
check('normal refusals send no email', !taken().length);

// ---- an unexpected error: one email
await rename('posts', 'posts_away');
const ask = '/posts?where[title][equals]=typed-by-the-user';
const first = await api('GET', ask);
const [mail, ...others] = taken();
check('the forced error is a 500', first.status === 500, first);
check('it sends one email', mail && !others.length, others);
if (mail) {
  const all = JSON.stringify(mail);
  check('to ALERT_EMAIL, from EMAIL_FROM', String(mail.to) === 'alerts@example.test' && mail.from.includes('cms@example.test'), all);
  check('it says when', mail.text.includes(new Date().toISOString().slice(0, 10)), mail.text);
  check('it says which address and screen', /^Address: GET \/api\/posts$/m.test(mail.text) && /^Screen: \/admin\/collections\/posts\/7$/m.test(mail.text), mail.text);
  check("it says the user's role", /^User's role: super_admin$/m.test(mail.text), mail.text);
  check('it says what went wrong', /^Error: .*42P01.*relation "posts" does not exist/m.test(mail.text), mail.text);
  const never = [email, name, password, token, 'cookie-value-secret', 'private-note', 'typed-by-the-user', process.env.PAYLOAD_SECRET!, process.env.DATABASE_URL!, process.env.RESEND_API_KEY!, 'select ', 'localhost'];
  check('it holds no password, token, cookie, address of the database, input or personal data', !never.some((s) => all.includes(s)), never.filter((s) => all.includes(s)));
}
check('the same error again sends none', (await api('GET', ask)).status === 500 && !taken().length);
check('nor on another entry', (await api('GET', '/posts/12')).status === 500 && !taken().length);

// ---- which errors, and how often
const clock = Date.now;
let hours = 0;
const later = () => {
  hours += 61;
  Date.now = () => clock() + hours * 60_000;
};
// a login does not live through hours of a moved clock, so these call the hook itself
const req = { method: 'PATCH', url: 'http://localhost/api/posts/3?x=1', headers: new Headers(), user: { role: 'seo_editor', email, name }, data: { title: 'Text the user typed', deep: [{ note: 'deep-note' }] }, query: {}, payload } as never;
const broken = (message: string, more: object = {}) => alertOnError({ error: Object.assign(new Error(message), more) as never, req, context: {}, result: {} as never } as never);
await broken('one');
check('an error without a status sends an email', taken().length === 1);
await broken('one');
check('and not a second time within the hour', !taken().length);
later();
await broken('one');
check('after an hour it does again', taken().length === 1);
for (const status of [400, 401, 403, 404, 409]) await broken(`refusal ${status}`, { status });
check('no email for an error with status 400, 401, 403, 404 or 409', !taken().length);
await broken('two', { status: 503 });
check('an email for an error with status 503', taken().length === 1);
Date.now = clock;

// ---- the answer to the user is the same whatever the email does
for (const [what, reply] of [
  ['Resend refuses', async () => Response.json({ statusCode: 422, name: 'validation_error', message: 'no' }, { status: 422 })],
  ['Resend cannot be reached', async () => Promise.reject(new TypeError('fetch failed'))],
  ['Resend never answers', () => new Promise<Response>(() => {})],
] as const) {
  answer = reply;
  const table = what === 'Resend never answers' ? 'projects' : 'events';
  await rename(table, `${table}_away`);
  const got = await api('GET', `/${table}`);
  check(`${what}: the user gets the same answer`, got.status === first.status && got.text === first.text, got);
  check(`${what}: it was tried once`, taken().length === 1);
  check(`${what}: the answer does not wait long`, got.ms < 6000, got.ms);
  await rename(`${table}_away`, table);
}
answer = async () => Response.json({ id: 'stub' });
await broken('three');
check('emails go out again after that', taken().length === 1);

// ---- what an error text may carry
for (const [text, hidden, stays] of [
  [`connect ECONNREFUSED 10.1.2.3:5432`, ['10.1.2.3'], 'ECONNREFUSED'],
  [`no route to postgres://me:pw-in-link@db.example.test:5432/x now`, ['pw-in-link', 'db.example.test'], 'no route to'],
  [`refused ${process.env.DATABASE_URL}`, [process.env.DATABASE_URL!], 'refused'],
  [`bad key ${process.env.PAYLOAD_SECRET}`, [process.env.PAYLOAD_SECRET!], 'bad key'],
  [`jwt eyJhbGciOiJI.eyJpZCI6MX0.c2ln malformed`, ['eyJ'], 'malformed'],
  [`token ghp_a1B2c3D4e5F6g7H8i9J0 expired`, ['ghp_', 'a1B2c3'], 'expired'],
  [`user ${name} <${email}> or other.person@mail.example is blocked`, [name, email, 'other.person'], 'is blocked'],
  [`cannot save Text the user typed or deep-note here`, ['Text the user typed', 'deep-note'], 'cannot save'],
  [`invalid input syntax for type integer: "John "Jay" 555"`, ['John', 'Jay'], 'invalid input syntax for type integer'],
  [`Unexpected token, "{"title": hello" is not valid JSON`, ['hello'], 'not valid JSON'],
  [`call +1 (916) 555-0199 failed`, ['555-0199'], 'failed'],
  [`GET https://api.github.com/repos/x?token=abc failed`, ['token=abc'], 'https://api.github.com/repos/x'],
] as const) {
  await broken(text);
  const [got] = taken();
  const all = JSON.stringify(got ?? '');
  check(`gone from the email: ${text.slice(0, 30)}`, got && !hidden.some((h) => all.includes(h)) && all.includes(stays), all);
}

// ---- switched off
for (const setting of ['ALERT_EMAIL', 'RESEND_API_KEY', 'EMAIL_FROM']) {
  const was = process.env[setting];
  process.env[setting] = '';
  await broken(`without ${setting}`);
  check(`without ${setting} nothing is sent`, !taken().length);
  process.env[setting] = was;
}

console.log(`${failed ? 'FAILED ' : 'ok     '} login on the restored copy and the error emails: ${checks - failed} of ${checks} checks passed`);
process.exit(failed ? 1 : 0);
