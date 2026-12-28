// The preview of a draft (src/preview/, docs/cms-preview.md): it holds exactly the files Publish would write, writes and
// changes nothing itself, and only the right people and the preview's own build get it. Started by tests/run.mjs (npm test).
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { getPayload, handleEndpoints } from 'payload';
import config from '@payload-config';
import { contentStore } from '../src/cityPages/store';
import { isLocalDb } from '../src/localDb';
import { buildRequest, LINK_LIFE, signature } from '../src/preview/jobs';
import { isContentFile } from '../src/preview/files';

type Obj = Record<string, any>;
const root = process.env.CONTENT_ROOT ?? '';
if (!isLocalDb() || !/\/imkat_cms_tests_\w+$/.test(process.env.DATABASE_URL ?? '') || !path.basename(root).startsWith('imkat-cms-tests-') || !contentStore().name.startsWith('local files')) {
  console.error('Start the tests with "npm test": they need their own database and their own copy of the content files.');
  process.exit(2);
}
const SECRET = randomBytes(32).toString('hex');
const HOOK = 'https://api.vercel.com/v1/integrations/deploy/prj_test/test';
Object.assign(process.env, { PREVIEW_SECRET: SECRET, PREVIEW_DEPLOY_HOOK: HOOK, CRON_SECRET: randomBytes(16).toString('hex') });

const failed: string[] = [];
let checks = 0;
function check(what: string, good: unknown, found?: unknown) {
  checks++;
  if (good) return;
  failed.push(what);
  console.log(`  FAILED  ${what}${found === undefined ? '' : `\n          found: ${(typeof found === 'string' ? found : JSON.stringify(found) ?? 'nothing').slice(0, 400)}`}`);
}
async function part(name: string, run: () => Promise<void>) {
  const before = failed.length;
  try {
    await run();
  } catch (e) {
    check(`${name}: runs to its end`, false, e instanceof Error ? e.stack : String(e));
  }
  console.log(`${failed.length === before ? 'ok     ' : 'FAILED '} ${name}`);
}

// ---- no request leaves this computer: Vercel is played here

let hookCalls = 0;
let hookWorks = true;
/** The preview that is "online", by its address */
const online = new Map<string, string>();
globalThis.fetch = (async (url: string | URL | Request) => {
  const at = String(url instanceof Request ? url.url : url);
  if (at === HOOK) {
    hookCalls++;
    return new Response('{}', { status: hookWorks ? 201 : 500 });
  }
  const id = online.get(new URL(at).host);
  if (id) return new Response('', { status: 404, headers: { 'x-imkat-preview': id } });
  throw new Error(`no network in the tests: ${new URL(at).host}`);
}) as typeof fetch;

// ---- the website's files

const snapshot = () => new Map(fs.readdirSync(root, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => {
  const file = path.join(f.parentPath, f.name);
  return [path.relative(root, file).replaceAll('\\', '/'), fs.readFileSync(file, 'utf8')] as const;
}));
const original = snapshot();
function changedFiles(): Map<string, string> {
  return new Map([...snapshot()].filter(([f, text]) => original.get(f) !== text));
}
function resetFiles() {
  for (const f of changedFiles().keys()) {
    if (original.has(f)) fs.writeFileSync(path.join(root, f), original.get(f)!);
    else fs.rmSync(path.join(root, f));
  }
}

// ---- the API, as a browser uses it

const payload = await getPayload({ config });
payload.logger.level = 'silent';
const password = randomBytes(16).toString('hex');
type User = string | null;
async function api(user: User, method: string, url: string, body?: Obj): Promise<{ status: number; body: Obj; why: string }> {
  const res = await handleEndpoints({
    config,
    request: new Request(`http://localhost/api${url}`, { method, headers: { 'content-type': 'application/json', ...(user && { authorization: `JWT ${user}` }) }, ...(body && { body: JSON.stringify(body) }) }),
  });
  const json = (await res.json().catch(() => ({}))) as Obj;
  return { status: res.status, body: json, why: `${res.status} ${JSON.stringify(json.errors ?? json.message ?? '')}` };
}
async function user(name: string, role: string, sites: string[]): Promise<string> {
  const email = `preview-${name}@example.test`;
  await payload.create({ collection: 'users', data: { name, email, password, role, sites } as never, overrideAccess: true });
  return (await api(null, 'POST', '/users/login', { email, password })).body.token as string;
}
const superAdmin = await user('super', 'super_admin', []);
const sacramento = await user('sacramento', 'franchise_admin', ['sacramento']);
const seo = await user('seo', 'seo_editor', ['sacramento']);

const is = (field: string, value: string) => `where[${field}][equals]=${encodeURIComponent(value)}`;
const first = async (slug: string, where: string): Promise<Obj> => {
  const [doc] = (await api(superAdmin, 'GET', `/${slug}?limit=1&depth=0&${where}`)).body.docs ?? [];
  if (!doc) throw new Error(`${slug}: no entry to test with (${where})`);
  return doc;
};
const newest = async (slug: string, id: unknown) => (await api(superAdmin, 'GET', `/${slug}/${id}?depth=0&draft=true`)).body;
const published = async (slug: string, id: unknown) => (await api(superAdmin, 'GET', `/${slug}/${id}?depth=0`)).body;
const saveDraft = (who: User, slug: string, id: unknown, data: Obj) => api(who, 'PATCH', `/${slug}/${id}?draft=true&depth=0`, { ...data, _status: 'draft' });
const start = (who: User, slug: string, id: unknown) => api(who, 'POST', `/${slug}/${id}/draft-preview`);
const state = (who: User, slug: string, id: unknown) => api(who, 'GET', `/${slug}/${id}/draft-preview`);
const build = async (method: string, body?: Obj, secret = SECRET) => {
  const res = await buildRequest(payload, new Request('http://localhost/api/draft-preview', { method, headers: { authorization: `Bearer ${secret}` }, ...(body && { body: JSON.stringify(body) }) }));
  return { status: res.status, body: (await res.json()) as Obj, cache: res.headers.get('cache-control') };
};
/** Ends the preview that waits or runs, so the next one can start */
const clear = () => payload.kv.delete('draft-preview');

const sentence = (d: Obj) => Object.keys(d.values).find((k) => typeof d.values[k] === 'string' && /^[A-Z][A-Za-z ,.’']{24,200}$/.test(d.values[k]))!;
const pageText = (d: Obj): Obj => ({ values: { ...d.values, [sentence(d)]: `${d.values[sentence(d)]} today` } });
/** The moment a new entry is made is in its file */
const noTime = (text: string) => text.replace(/\d{4}-\d\d-\d\dT[\d:.]+Z/g, 'TIME');

/** Previews the saved draft, then publishes it: the files must be the same */
async function sameAsPublish(what: string, slug: string, id: unknown) {
  const [entry, live] = [await newest(slug, id), await published(slug, id)];
  await clear();
  const r = await start(superAdmin, slug, id);
  check(`${what}: the preview starts`, r.status === 200 && r.body.state === 'making' && !r.body.link, r.why);
  check(`${what}: the preview writes no file`, !changedFiles().size, [...changedFiles().keys()]);
  check(`${what}: the draft stays as it was`, JSON.stringify(await newest(slug, id)) === JSON.stringify(entry));
  check(`${what}: the published entry stays as it was`, JSON.stringify(await published(slug, id)) === JSON.stringify(live));
  const files: Obj[] = (await build('POST', { action: 'take' })).body.files ?? [];
  const pub = await api(superAdmin, 'PATCH', `/${slug}/${id}?depth=0`, { _status: 'published', ...(slug === 'posts' && { publishAt: null }) });
  check(`${what}: publish answers 200`, pub.status === 200, pub.why);
  const written = changedFiles();
  check(`${what}: publish writes something`, written.size > 0);
  check(`${what}: the preview has the files of Publish, byte for byte`, files.length === written.size && files.every((f) => noTime(f.text) === noTime(written.get(f.path) ?? '')), { preview: files.map((f) => f.path), publish: [...written.keys()] });
  resetFiles();
  // the entry back too, as the import does
  if (live.fileSha) await payload.update({ collection: slug as never, id: live.id, data: { ...live, _status: 'published' } as never, context: { importing: true }, overrideAccess: true });
}

// ---- the checks

await part('The preview holds what Publish writes', async () => {
  const project = await first('projects', `${is('site', 'main')}&sort=key`);
  await saveDraft(superAdmin, 'projects', project.id, { title: `${project.title} today` });
  await sameAsPublish('a project', 'projects', project.id);

  for (const [kind, where] of [['wordpress', '&sort=path'], ['guide', '&sort=path']] as const) {
    const post = await first('posts', is('kind', kind) + where);
    await saveDraft(superAdmin, 'posts', post.id, { h1: `${post.h1} today`, description: 'A description that is long enough to be shown under the title in the results of Google.' });
    await sameAsPublish(`a ${kind} post`, 'posts', post.id);
  }

  const page = await first('site-pages', is('path', '/'));
  await saveDraft(superAdmin, 'site-pages', page.id, pageText(page));
  await sameAsPublish('a website page', 'site-pages', page.id);

  // a changed question also writes the pages that keep their own list
  const about = await first('site-pages', is('path', '/about-us/'));
  const key = Object.keys(about.values).find((k) => Array.isArray(about.values[k]) && about.values[k][0]?.question)!;
  await saveDraft(superAdmin, 'site-pages', about.id, { values: { ...about.values, [key]: about.values[key].map((q: Obj, i: number) => (i ? q : { ...q, question: q.question.replace(/\?*$/, ' today?') })) } });
  await sameAsPublish('a question of a website page', 'site-pages', about.id);
});

await part('New entries, before their first Publish', async () => {
  const photo = 'https://imkat-media.s3.amazonaws.com/wp-content/uploads/2026/02/01060313/Dec-05-2024-6611-Benham-Way-8-scaled-1.jpg';
  const project = await api(superAdmin, 'POST', '/projects?draft=true&depth=0', {
    _status: 'draft', site: 'main', title: 'Preview Test Cottage', location: 'Davis, CA', area: '750', bedrooms: '2', bathrooms: '1', yearBuilt: '2026', style: 'Modern',
    descriptionHtml: 'A small cottage behind the main home, made for this test.', highlightTitle: 'Highlights', highlightsHtml: 'Bright rooms and a quiet garden.',
    featuredPhotos: Array.from({ length: 5 }, () => ({ url: photo, alt: 'Cottage' })), gallery: [{ url: photo, alt: 'Cottage' }],
  });
  check('a new project is saved as a draft', project.status === 201, project.why);
  await sameAsPublish('a new project', 'projects', project.body.doc?.id);

  const example = await first('posts', `${is('kind', 'wordpress')}&${is('site', 'main')}&sort=path`);
  const post = await api(superAdmin, 'POST', '/posts?draft=true&depth=0', {
    _status: 'draft', site: 'main', h1: 'Preview test article', photo, category: example.category, body: [{ id: 'section-0', title: '', html: '<p>The text of this article is only for the test.</p>' }],
    description: 'A description that is long enough to be shown under the title in the results of Google.',
  });
  check('a new post is saved as a draft', post.status === 201, post.why);
  const id = post.body.doc?.id;
  const at = new Date(Date.now() + 86_400_000).toISOString();
  const dated = await saveDraft(superAdmin, 'posts', id, { publishAt: at });
  check('it gets a publish date', dated.status === 200, dated.why);
  await sameAsPublish('a new post with a publish date', 'posts', id);
});

await part('What cannot be previewed', async () => {
  await clear();
  const page = await first('site-pages', is('path', '/adu-design/'));
  const calls = hookCalls;
  const none = await start(superAdmin, 'site-pages', page.id);
  check('an entry without a change: refused', none.status === 400 && /same as the page/.test(none.why), none.why);
  await saveDraft(superAdmin, 'site-pages', page.id, { values: { ...page.values, [sentence(page)]: '<script>alert(1)</script>' } });
  const bad = await start(superAdmin, 'site-pages', page.id);
  check('a draft that Publish refuses: refused with its reason', bad.status === 400 && /Not published/.test(bad.why), bad.why);
  check('neither starts a build', hookCalls === calls && !(await build('GET')).body.waiting);
  await saveDraft(superAdmin, 'site-pages', page.id, { values: page.values });
  for (const file of ['redirects.mjs', 'content/../lib/a.json', '/content/a.json', 'content/a.js', 'content/.env.json', 'content//a.json', 'middleware.ts']) check(`${file} is no content file`, !isContentFile(file));
});

await part('Who may make and see one', async () => {
  await clear();
  const main = await first('site-pages', is('path', '/'));
  const own = await first('site-pages', `${is('franchise', 'sacramento')}&sort=path`);
  await saveDraft(superAdmin, 'site-pages', main.id, pageText(main));
  await saveDraft(sacramento, 'site-pages', own.id, pageText(own));
  for (const [name, who] of [['nobody', null], ['the Sacramento admin', sacramento], ['the SEO editor', seo]] as const) {
    check(`${name} makes no preview of a main-site page`, [401, 403, 404].includes((await start(who, 'site-pages', main.id)).status));
    check(`${name} does not see its state`, [401, 403, 404].includes((await state(who, 'site-pages', main.id)).status));
  }
  check('the SEO editor makes no preview of a Sacramento page', (await start(seo, 'site-pages', own.id)).status === 403);
  check('none of them started a build', !(await build('GET')).body.waiting);
  const ok = await start(sacramento, 'site-pages', own.id);
  check('the Sacramento admin previews a Sacramento page', ok.status === 200, ok.why);
  for (const who of [null, superAdmin]) check('no request reads the stored drafts', [401, 403, 404].includes((await api(who, 'GET', '/payload-kv?limit=1')).status));
  check('the preview changes no file', !changedFiles().size);
});

await part('From the button to the link', async () => {
  await clear();
  const main = await first('site-pages', is('path', '/'));
  const other = await first('projects', `${is('site', 'main')}&sort=key`);
  await saveDraft(superAdmin, 'site-pages', main.id, pageText(main));
  await saveDraft(superAdmin, 'projects', other.id, { title: `${other.title} again` });

  hookWorks = false;
  const down = await start(superAdmin, 'site-pages', main.id);
  check('Vercel does not answer: said, without the hook’s address', down.status === 502 && !down.why.includes('api.vercel.com'), down.why);
  hookWorks = true;
  check('after that it can be started again', (await start(superAdmin, 'site-pages', main.id)).status === 200);
  const busy = await start(superAdmin, 'projects', other.id);
  check('a second one waits for the first', busy.status === 409, busy.why);

  check('the build needs the secret', (await build('GET', undefined, 'x'.repeat(64))).status === 401 && (await build('POST', { action: 'take' }, '')).status === 401);
  check('a build finds it waiting', (await build('GET')).body.waiting === true);
  const taken = await build('POST', { action: 'take' });
  check('the build gets the files, uncached', taken.status === 200 && taken.body.files.length === 1 && taken.cache === 'private, no-store');
  check('only once', (await build('POST', { action: 'take' })).status === 404 && !(await build('GET')).body.waiting);
  check('the stored job no longer has the texts', !JSON.stringify(await payload.kv.get('draft-preview')).includes('today'));
  for (const host of ['example.com', 'a.vercel.app/x', 'a.vercel.app@example.com', '']) check(`the address "${host}" is refused`, (await build('POST', { action: 'built', id: taken.body.id, host })).status === 400);
  check('an answer for another preview is refused', (await build('POST', { action: 'built', id: 'f'.repeat(24), host: 'a.vercel.app' })).status === 409);
  check('the build says where it is', (await build('POST', { action: 'built', id: taken.body.id, host: 'preview-1.vercel.app' })).status === 200);
  check('not online yet: no link', (await state(superAdmin, 'site-pages', main.id)).body.state === 'making');
  online.set('preview-1.vercel.app', 'e'.repeat(24));
  check('another preview at that address: no link', (await state(superAdmin, 'site-pages', main.id)).body.state === 'making');
  online.set('preview-1.vercel.app', taken.body.id);
  const ready = (await state(superAdmin, 'site-pages', main.id)).body;
  const link = new URL(ready.link ?? 'http://none/');
  const [end, sign] = (link.searchParams.get('preview') ?? '').split('.');
  check('online: the link of this page', ready.state === 'ready' && link.host === 'preview-1.vercel.app' && link.pathname === '/', ready);
  check('it is signed for this preview and ends in a day', sign === signature(SECRET, taken.body.id, Number(end)) && Math.abs(Number(end) - Date.now() - LINK_LIFE) < 60_000);
  check('it names the draft it shows', Date.parse(ready.savedAt) === Date.parse((await newest('site-pages', main.id)).updatedAt));

  check('the next one can start', (await start(superAdmin, 'projects', other.id)).status === 200);
  check('the first link stays', (await state(superAdmin, 'site-pages', main.id)).body.state === 'ready');
  const second = await build('POST', { action: 'take' });
  await build('POST', { action: 'failed', id: second.body.id });
  check('a build that failed is said', (await state(superAdmin, 'projects', other.id)).body.state === 'failed');
  await start(superAdmin, 'projects', other.id);
  const job = (await payload.kv.get('draft-preview:projects:' + other.id)) as Obj;
  await payload.kv.set('draft-preview:projects:' + other.id, { ...job, startedAt: Date.now() - 16 * 60_000 });
  check('a build that never answers has failed after 15 minutes', (await state(superAdmin, 'projects', other.id)).body.state === 'failed');
  const old = (await payload.kv.get('draft-preview:site-pages:' + main.id)) as Obj;
  await payload.kv.set('draft-preview:site-pages:' + main.id, { ...old, end: Date.now() - 1 });
  check('after its end there is no link', (await state(superAdmin, 'site-pages', main.id)).body.state === 'none');
});

await part('Switched off without its settings', async () => {
  await clear();
  const main = await first('site-pages', is('path', '/'));
  for (const name of ['PREVIEW_SECRET', 'PREVIEW_DEPLOY_HOOK']) {
    const was = process.env[name];
    process.env[name] = '';
    check(`without ${name}: refused`, (await start(superAdmin, 'site-pages', main.id)).status === 400);
    if (name === 'PREVIEW_SECRET') check('without PREVIEW_SECRET no build gets in', (await build('GET', undefined, '')).status === 401);
    process.env[name] = was;
  }
});

console.log(`\n${checks} checks, ${failed.length} failed${failed.length ? `:\n${failed.map((f) => `- ${f}`).join('\n')}` : ''}`);
process.exit(failed.length ? 1 : 0);
