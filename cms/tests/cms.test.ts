// What the CMS must always do, checked through its own API with real logins: the roles, drafts, Publish, refused values
// and Restore, on all 13 screens. Started by tests/run.mjs (npm test), which gives it an empty database filled from a
// copy of content/. Every check runs, also after one fails; the end lists the failed ones.
import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { getPayload, handleEndpoints } from 'payload';
import config from '@payload-config';
import { ConflictError, contentStore } from '../src/cityPages/store';
import { addressTaken } from '../src/contentTypes/newEntry';
import { isLocalDb } from '../src/localDb';

type Obj = Record<string, any>;
const root = process.env.CONTENT_ROOT ?? '';
if (!isLocalDb() || !/\/imkat_cms_tests_\w+$/.test(process.env.DATABASE_URL ?? '') || !path.basename(root).startsWith('imkat-cms-tests-') || !contentStore().name.startsWith('local files')) {
  console.error('Start the tests with "npm test": they need their own database and their own copy of the content files.');
  process.exit(2);
}

// ---- the results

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

// ---- the website's files

const read = () => new Map((fs.readdirSync(root, { recursive: true, withFileTypes: true })).filter((f) => f.isFile()).map((f) => {
  const file = path.join(f.parentPath, f.name);
  const { mtimeMs, size } = fs.statSync(file);
  return [path.relative(root, file).replaceAll('\\', '/'), `${mtimeMs} ${size}`] as const;
}));
const original = new Map([...read().keys()].map((f) => [f, fs.readFileSync(path.join(root, f))]));
let stamps = read();
/** The files that are not as they were when the tests started */
function changedFiles(): string[] {
  const now = read();
  const out = [...original.keys()].filter((f) => !now.has(f));
  for (const [f, stamp] of now) if (stamps.get(f) !== stamp && !original.get(f)?.equals(fs.readFileSync(path.join(root, f)))) out.push(f);
  return out.sort();
}
/** Puts the files back, so a failed check does not spoil the next one */
function resetFiles(changed = changedFiles()) {
  if (!changed.length) return;
  for (const f of changed) {
    const was = original.get(f);
    if (was) fs.writeFileSync(path.join(root, f), was);
    else fs.rmSync(path.join(root, f));
  }
  stamps = read();
}
/** Where two JSON values differ: one entry for each place */
function places(a: any, b: any, at = ''): string[] {
  if (a && b && typeof a === 'object' && typeof b === 'object') return [...new Set([...Object.keys(a), ...Object.keys(b)])].flatMap((k) => places(a[k], b[k], `${at}/${k}`));
  return a === b ? [] : [at];
}
const changedPlaces = (file: string) => places(JSON.parse(original.get(file)?.toString('utf8') ?? 'null'), JSON.parse(fs.readFileSync(path.join(root, file), 'utf8')));

// ---- the API, as a browser uses it

const payload = await getPayload({ config });
payload.logger.level = 'silent'; // many checks ask for a refusal; a failed check prints the answer itself
const password = randomBytes(16).toString('hex');
type User = string | null;
async function api(user: User, method: string, url: string, body?: Obj): Promise<{ status: number; body: Obj; why: string }> {
  const res = await handleEndpoints({
    config,
    request: new Request(`http://localhost${`/api${url}`}`, {
      method,
      headers: { 'content-type': 'application/json', ...(user && { authorization: `JWT ${user}` }) },
      ...(body && { body: JSON.stringify(body) }),
    }),
  });
  const json = (await res.json().catch(() => ({}))) as Obj;
  return { status: res.status, body: json, why: `${res.status} ${JSON.stringify(json.errors ?? json.message ?? '')}` };
}
async function user(name: string, role: string, sites: string[]): Promise<string> {
  const email = `${name}@example.test`;
  await payload.create({ collection: 'users', data: { name, email, password, role, sites } as never, overrideAccess: true });
  const { body, why } = await api(null, 'POST', '/users/login', { email, password });
  if (!body.token) throw new Error(`${name} cannot log in: ${why}`);
  return body.token as string;
}
const superAdmin = await user('super', 'super_admin', []);
const sacramento = await user('sacramento', 'franchise_admin', ['sacramento']);
const reno = await user('reno', 'franchise_admin', ['reno']);
const seo = await user('seo', 'seo_editor', ['sacramento']);

const list = async (who: User, slug: string, where = ''): Promise<Obj[]> => (await api(who, 'GET', `/${slug}?limit=1000&depth=0${where && `&${where}`}`)).body.docs ?? [];
const is = (field: string, value: string) => `where[${field}][equals]=${encodeURIComponent(value)}`;
const get = async (slug: string, id: unknown, draft = false) => (await api(superAdmin, 'GET', `/${slug}/${id}?depth=0${draft ? '&draft=true' : ''}`)).body;
const publish = (who: User, slug: string, id: unknown, data: Obj) => api(who, 'PATCH', `/${slug}/${id}?depth=0`, { ...data, _status: 'published' });
const lastPublished = async (slug: string, id: unknown) => (await list(superAdmin, `${slug}/versions`, `${is('parent', String(id))}&${is('version._status', 'published')}&sort=-updatedAt`))[0];

/** An entry without what each save changes: dates, row ids, file ids; an empty field is null or '' */
const plain = (v: any): any =>
  Array.isArray(v) ? v.map(plain)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).filter(([k, x]) => !['id', 'updatedAt', 'createdAt', 'fileSha'].includes(k) && x !== null && x !== '').map(([k, x]) => [k, plain(x)]))
  : v;
const same = (a: Obj, b: Obj) => !places(plain(a), plain(b)).length;
/** Puts an entry back as the import does, so a failed check does not spoil the next one */
async function resetEntry(slug: string, was: Obj) {
  if (!same(await get(slug, was.id), was)) await payload.update({ collection: slug as never, id: was.id, data: { ...was, _status: 'published' } as never, context: { importing: true }, overrideAccess: true });
}

// ---- the 13 screens: an entry of each, and one change to it

const more = (field: string) => (d: Obj): Obj => ({ [field]: `${d[field]} today` });
const isQuestions = (v: unknown): v is Obj[] => Array.isArray(v) && Boolean(v[0]?.question);
/** The first plain sentence of a website page */
const sentence = (d: Obj) => Object.keys(d.values).find((k) => typeof d.values[k] === 'string' && /^[A-Z][A-Za-z ,.’']{24,200}$/.test(d.values[k]));
const pageText = (d: Obj): Obj => ({ values: { ...d.values, [sentence(d)!]: `${d.values[sentence(d)!]} today` } });
/** `places`: how often the file holds the changed value, 1 unless given */
interface Screen { slug: string; where: string; edit: (d: Obj) => Obj; file: string | RegExp; places?: number }
const SCREENS: Screen[] = [
  { slug: 'site-pages', where: is('path', '/'), edit: pageText, file: 'content/live-pages/home/home.json' },
  { slug: 'client-city-pages', where: `${is('source', 'main')}&sort=path`, edit: more('intro'), file: 'content/cities/cities.json' },
  { slug: 'landing-pages', where: is('path', '/stockton/'), edit: more('mapAlt'), file: 'content/landing/city-pages.json' },
  { slug: 'model-pages', where: 'sort=path', edit: more('planAlt'), file: /^content\/model-pages\/main\// },
  // written once, stored for the main and the Reno page
  { slug: 'package-pages', where: 'sort=key', edit: more('summary'), file: 'content/extra/packages.json', places: 2 },
  { slug: 'faq-sets', where: is('key', 'common'), edit: more('title'), file: 'content/faq/common.json' },
  { slug: 'google-reviews', where: '', edit: (d) => ({ count: d.count + 1 }), file: 'content/reviews.json' },
  { slug: 'franchise-pages', where: is('path', '/sacramento/'), edit: more('title'), file: 'content/franchises/sacramento.json' },
  { slug: 'projects', where: `${is('site', 'main')}&sort=key`, edit: more('title'), file: /^content\/project-pages\/main\// },
  { slug: 'events', where: `${is('site', 'main')}&sort=key`, edit: more('title'), file: /^content\/event-pages\/main\// },
  { slug: 'posts', where: `${is('kind', 'wordpress')}&${is('site', 'main')}&sort=path`, edit: more('h1'), file: /^content\/blog-posts\/main\// },
  { slug: 'seo-pages', where: is('path', '/about-us/'), edit: more('title'), file: 'content/wp/pages.json' },
  { slug: 'franchises', where: is('id', 'sacramento'), edit: more('county'), file: 'content/franchises/sacramento.json' },
];
const entries = new Map<string, Obj>();
for (const s of SCREENS) {
  const [doc] = await list(superAdmin, s.slug, s.where);
  if (!doc) throw new Error(`${s.slug}: no entry to test with (${s.where})`);
  entries.set(s.slug, doc);
}
const isFile = (s: Screen, files: string[]) => files.length === 1 && (typeof s.file === 'string' ? files[0] === s.file : s.file.test(files[0]!));
const pageOf = async (site: string) => (await list(superAdmin, 'site-pages', `${is('franchise', site)}&sort=path`)).find(sentence)!;

/** The request is refused, and neither the website's files nor the entry change */
async function refused(what: string, statuses: number[], send: () => Promise<{ status: number; why: string }>, now: () => Promise<Obj>, putBack?: (was: Obj) => Promise<unknown>) {
  const before = await now();
  const r = await send();
  check(`${what}: refused (${statuses.join(' or ')})`, statuses.includes(r.status), r.why);
  const files = changedFiles();
  check(`${what}: no file changes`, !files.length, files);
  const after = await now();
  check(`${what}: the entry stays`, same(after, before), places(plain(before), plain(after)));
  resetFiles(files);
  if (!same(after, before)) await putBack?.(before);
}

// ---- the checks

await part('Roles: who sees what', async () => {
  for (const { slug } of SCREENS) {
    const field = slug === 'franchises' ? 'id' : 'franchise';
    const all = await list(superAdmin, slug);
    check(`${slug}: the super admin sees more than one site or the main site`, all.some((d) => d[field] !== 'sacramento'));
    check(`${slug}: nobody reads it without a login`, (await api(null, 'GET', `/${slug}?limit=1`)).status >= 401);
    for (const [name, who] of [['Sacramento admin', sacramento], ['Sacramento SEO editor', seo]] as const) {
      const own = all.filter((d) => d[field] === 'sacramento').length;
      const r = await api(who, 'GET', `/${slug}?limit=1000&depth=0`);
      const seen = (r.body.docs ?? []) as Obj[];
      check(`${slug}: the ${name} sees all ${own} Sacramento entries and no other`, r.status === 200 && seen.length === own && seen.every((d) => d[field] === 'sacramento'), `${r.status}, ${seen.length} entries`);
      const versions = await list(who, `${slug}/versions`);
      check(`${slug}: the ${name} sees no versions of other sites`, versions.every((v) => (slug === 'franchises' ? v.parent : v.version.franchise) === 'sacramento'));
    }
  }
});

await part('Roles: who changes what', async () => {
  const own = await pageOf('sacramento');
  const other = await pageOf('san-jose');
  const r = await publish(sacramento, 'site-pages', own.id, pageText(own));
  check('Sacramento admin publishes a Sacramento page', r.status === 200 && changedFiles().length === 1, r.why);
  const back = await publish(sacramento, 'site-pages', own.id, { values: own.values });
  check('Sacramento admin publishes the old text again', back.status === 200 && !changedFiles().length, back.why);
  resetFiles();

  const NO = [401, 403, 404];
  for (const [name, who] of [['nobody', null], ['Sacramento admin', sacramento], ['Reno admin', reno], ['SEO editor', seo]] as const) {
    await refused(`${name} publishes a San Jose page`, NO, () => publish(who, 'site-pages', other.id, pageText(other)), () => get('site-pages', other.id));
    await refused(`${name} saves a draft of a San Jose page`, NO, () => api(who, 'PATCH', `/site-pages/${other.id}?draft=true`, { ...pageText(other), _status: 'draft' }), () => get('site-pages', other.id, true));
    for (const s of SCREENS.filter((x) => !['franchise-pages', 'franchises'].includes(x.slug))) {
      const doc = entries.get(s.slug)!;
      await refused(`${name} publishes a main-site entry of ${s.slug}`, NO, () => publish(who, s.slug, doc.id, s.edit(doc)), () => get(s.slug, doc.id));
    }
    await refused(`${name} publishes Site settings`, NO, () => api(who, 'POST', '/globals/site-settings', { main: { name: 'Other' }, _status: 'published' }), async () => (await api(superAdmin, 'GET', '/globals/site-settings?depth=0')).body);
    check(`${name} adds no user`, NO.includes((await api(who, 'POST', '/users', { name: 'x', email: `${name.replace(/\W/g, '')}2@example.test`, password, role: 'super_admin' })).status));
  }
  await refused('SEO editor publishes a Sacramento website page', NO, () => publish(seo, 'site-pages', own.id, pageText(own)), () => get('site-pages', own.id));

  const office = entries.get('franchise-pages')!;
  const search = await publish(seo, 'franchise-pages', office.id, more('title')(office));
  check('SEO editor publishes a search title of Sacramento', search.status === 200 && changedFiles().length === 1, search.why);
  await publish(seo, 'franchise-pages', office.id, { title: office.title });
  check('SEO editor puts the search title back', !changedFiles().length, changedFiles());
  resetFiles();

  const me = (await api(sacramento, 'GET', '/users/me')).body.user as Obj;
  await api(sacramento, 'PATCH', `/users/${me.id}`, { role: 'super_admin', sites: ['san-jose'] });
  const still = await get('users', me.id);
  check('Sacramento admin cannot give themself another role or site', still.role === 'franchise_admin' && String(still.sites) === 'sacramento', { role: still.role, sites: still.sites });
});

for (const s of SCREENS) {
  await part(`${s.slug}: draft, publish, restore`, async () => {
    const { slug, edit } = s;
    const id = entries.get(slug)!.id;
    const before = await get(slug, id);
    const version = await lastPublished(slug, id);
    if (!version) throw new Error('no published version');

    const draft = await api(superAdmin, 'PATCH', `/${slug}/${id}?draft=true&depth=0`, { ...edit(before), _status: 'draft' });
    check(`${slug}: a draft is saved`, draft.status === 200 && !same(await get(slug, id, true), before), draft.why);
    check(`${slug}: a draft changes no file`, !changedFiles().length, changedFiles());
    check(`${slug}: a draft does not change the published entry`, same(await get(slug, id), before));
    resetFiles();

    const pub = await publish(superAdmin, slug, id, edit(before));
    const files = changedFiles();
    check(`${slug}: publish answers 200`, pub.status === 200, pub.why);
    check(`${slug}: publish changes only its own file`, isFile(s, files), files);
    if (files.length === 1) check(`${slug}: publish changes only that value in it`, changedPlaces(files[0]!).length === (s.places ?? 1), changedPlaces(files[0]!));

    const back = await api(superAdmin, 'POST', `/${slug}/versions/${version.id}?depth=0`);
    check(`${slug}: restore answers 200`, back.status === 200, back.why);
    check(`${slug}: after restore the file is as before the edit`, !changedFiles().length, changedFiles());
    const after = await get(slug, id);
    check(`${slug}: after restore the entry is as before the edit`, same(after, before), places(plain(before), plain(after)));
    resetFiles();
    await resetEntry(slug, before);
  });
}

await part('Restore: only on the own site', async () => {
  const other = await pageOf('san-jose');
  const version = await lastPublished('site-pages', other.id);
  await publish(superAdmin, 'site-pages', other.id, pageText(other));
  const file = changedFiles()[0]!;
  const edited = fs.readFileSync(path.join(root, file), 'utf8');
  const r = await api(sacramento, 'POST', `/site-pages/versions/${version!.id}`);
  check('Sacramento admin restores a San Jose page: refused', [403, 404].includes(r.status), r.why);
  check('Sacramento admin restores a San Jose page: the file stays', fs.readFileSync(path.join(root, file), 'utf8') === edited);
  await api(superAdmin, 'POST', `/site-pages/versions/${version!.id}`);
  check('the super admin restores it', !changedFiles().length, changedFiles());
  resetFiles();
  await resetEntry('site-pages', other);
});

await part('Restore: questions, and the pages and sets that follow', async () => {
  // the file of a website page keeps a mark that its questions were changed here ("faqEdited"), and a page that follows
  // it its own list: there the entries are compared, not the files
  const set = entries.get('faq-sets')!;
  const page = (await list(superAdmin, 'site-pages', is('path', '/about-us/')))[0]!;
  const key = Object.keys(page.values).find((k) => isQuestions(page.values[k]))!;
  const ask = (q: Obj[]) => q.map((x, i) => (i ? x : { ...x, question: x.question.replace(/\?*$/, ' today?') }));
  for (const [slug, doc, edit, others] of [
    ['faq-sets', set, { questions: ask(set.questions) }, is('base', 'common')],
    ['site-pages', page, { values: { ...page.values, [key]: ask(page.values[key]) } }, is('follows', '/about-us/')],
  ] as const) {
    const before = await get(slug, doc.id);
    const followers = await list(superAdmin, slug, others);
    check(`${slug}: there are entries that follow it`, followers.length > 1, followers.length);
    const version = await lastPublished(slug, doc.id);
    const pub = await publish(superAdmin, slug, doc.id, edit);
    check(`${slug}: a question is published`, pub.status === 200 && changedFiles().length > 0, pub.why);
    const back = await api(superAdmin, 'POST', `/${slug}/versions/${version!.id}`);
    check(`${slug}: restore of a question answers 200`, back.status === 200, back.why);
    check(`${slug}: the questions are back`, same(await get(slug, doc.id), before));
    if (slug === 'faq-sets') check('faq-sets: after restore of a question the file is as before', !changedFiles().length, changedFiles());
    for (const f of followers) check(`${slug}: ${f.path ?? f.key}, which follows it, is as before`, same(await get(slug, f.id), f), places(plain(f), plain(await get(slug, f.id))));
    resetFiles();
    for (const was of [before, ...followers]) await resetEntry(slug, was);
  }
});

await part('The CMS itself keeps the fixed fields up to date', async () => {
  // nobody can send them, but the import and the publish of a main page set them: the page editor draws from `outline`
  const main = (await list(superAdmin, 'site-pages', is('path', '/adu-design/')))[0]!;
  const followers = await list(superAdmin, 'site-pages', is('follows', '/adu-design/'));
  const shared = (f: Obj) => Object.keys(main.values).find((k) => typeof main.values[k] === 'string' && /^[A-Z][A-Za-z ,.’']{24,}$/.test(main.values[k]) && f.values[k] === main.values[k]);
  const follower = followers.find(shared);
  if (!follower) throw new Error('/adu-design/: no page that follows it shares a text with it');
  const key = shared(follower)!;
  const text = `${main.values[key]} today`;
  const pub = await publish(superAdmin, 'site-pages', main.id, { values: { ...main.values, [key]: text } });
  check('a main page is published', pub.status === 200, pub.why);
  const now = await get('site-pages', follower.id);
  check(`${follower.path}, which follows it, has the new text`, now.values[key] === text, now.values[key]);
  check(`${follower.path}, which follows it, shows the new text in the editor`, JSON.stringify(now.outline).includes(text));
  resetFiles();
  for (const was of [main, ...followers]) await resetEntry('site-pages', was);

  for (const [slug, field, value] of [['site-pages', 'fileSha', 'new'], ['site-pages', 'outline', []], ['faq-sets', 'usedOn', 'New'], ['model-pages', 'path', '/models/new/']] as const) {
    const was = await get(slug, entries.get(slug)!.id);
    await payload.update({ collection: slug, id: was.id, data: { [field]: value } as never, context: { importing: true }, overrideAccess: true });
    check(`${slug}: the import updates ${field}`, JSON.stringify((await get(slug, was.id))[field]) === JSON.stringify(value));
    await payload.update({ collection: slug, id: was.id, data: { [field]: was[field] } as never, context: { importing: true }, overrideAccess: true });
  }
});

await part('An entry stays the entry of its page', async () => {
  for (const slug of ['site-pages', 'landing-pages', 'model-pages', 'package-pages', 'faq-sets', 'google-reviews']) {
    const id = entries.get(slug)!.id;
    const before = await get(slug, id);
    await publish(superAdmin, slug, id, { path: '/other/', key: 'other', file: 'content/other.json', followFiles: ['content/other.json'] });
    const after = await get(slug, id);
    check(`${slug}: the address, key and file cannot be changed`, same(after, before) && !changedFiles().length, places(plain(before), plain(after)));
    resetFiles();
    await resetEntry(slug, before);
  }
});

await part('Refused values: Site settings (CMS16)', async () => {
  const settings = async () => (await api(superAdmin, 'GET', '/globals/site-settings?depth=0')).body;
  const start = await settings();
  const { main, reno: nevada } = start;
  const send = (data: Obj) => api(superAdmin, 'POST', '/globals/site-settings?depth=0', { ...data, _status: 'published' });
  for (const [what, data] of [
    ['a Nevada licence', { reno: { ...nevada, licenseState: 'Nevada' } }],
    ['no licence number', { main: { ...main, licenseNumber: '' } }],
    ['a phone that is no number', { main: { ...main, phoneDisplay: 'call us' } }],
    ['a phone link of another number', { main: { ...main, phoneE164: '+15305550100' } }],
    ['a website address without https', { main: { ...main, origin: 'http://imkatconstruction.com' } }],
    ['another base path', { reno: { ...nevada, basePath: '/nevada' } }],
    ['an empty name', { main: { ...main, name: '' } }],
  ] as [string, Obj][]) await refused(`Site settings with ${what}`, [400], () => send(data), settings, (was) => payload.updateGlobal({ slug: 'site-settings', data: was as never, context: { importing: true } }));

  const good = await send({ main: { ...main, projectsText: `${main.projectsText} today` } });
  check('Site settings with a good value: published', good.status === 200 && String(changedFiles()) === 'content/settings/sites.json', good.why);
  resetFiles();
  await payload.updateGlobal({ slug: 'site-settings', data: { ...start, _status: 'published' } as never, context: { importing: true } });
});

await part('Refused values: SEO and City pages (CMS19)', async () => {
  const [renoSeo] = await list(superAdmin, 'seo-pages', `${is('franchise', 'reno')}&sort=path&where[path][not_equals]=/reno/`);
  const [renoCity] = await list(superAdmin, 'client-city-pages', `${is('source', 'reno')}&sort=path`);
  const mainSeo = entries.get('seo-pages')!;
  const mainCity = entries.get('client-city-pages')!;
  const NEVADA = 'IMKAT is a licensed Nevada contractor.';
  for (const [slug, doc, what, data] of [
    ['seo-pages', mainSeo, 'an empty title', { title: '' }],
    ['seo-pages', mainSeo, 'code in the title', { title: 'About <script>alert(1)</script>' }],
    ['seo-pages', mainSeo, 'code in the description', { description: 'About us <script>alert(1)</script> and our work in California.' }],
    ['seo-pages', mainSeo, 'a picture address that is code', { ogImage: 'javascript:alert(1)' }],
    ['seo-pages', renoSeo!, 'a Nevada licence', { description: NEVADA }],
    ['client-city-pages', mainCity, 'an empty text', { intro: '' }],
    ['client-city-pages', mainCity, 'code in a text', { intro: 'ADUs <script>alert(1)</script>' }],
    ['client-city-pages', mainCity, 'a photo address that is code', { hero: 'javascript:alert(1)' }],
    ['client-city-pages', renoCity!, 'a Nevada licence', { intro: NEVADA }],
  ] as [string, Obj, string, Obj][]) await refused(`${slug} with ${what}`, [400], () => publish(superAdmin, slug, doc.id, data), () => get(slug, doc.id), (was) => resetEntry(slug, was));
});

await part('Refused values: a new office (CMS27)', async () => {
  const office = (id: string, more: Obj = {}) => ({ id, name: 'Test Office', phone: '(916) 555-0100', county: 'Test County', copyFrom: 'sacramento', _status: 'published', ...more });
  const none = (id: string) => async () => ({ found: (await api(superAdmin, 'GET', `/franchises?${is('id', id)}`)).body.totalDocs, pages: (await list(superAdmin, 'franchise-pages', is('franchise', id))).length });
  // for each place where the website has addresses: one that is in no other place, so that only the rule for it can refuse
  const json = (f: string) => JSON.parse(original.get(f)!.toString('utf8'));
  const landing = (f: string) => (json(`content/landing/${f}.json`) as { path?: string }[]).map((e) => e.path ?? '');
  const inFolder = (dir: string) => [...original.keys()].filter((f) => path.posix.dirname(f) === dir && f.endsWith('.json')).map((f) => `/${path.posix.basename(f, '.json')}/`);
  const taken: Record<string, string[]> = {
    'a page': [...Object.keys(json('content/wp/pages.json')), ...Object.keys(json('content/extra/pages.json'))],
    'a city ad page': landing('city-pages'),
    'a general ad page': landing('general-pages'),
    'a single ad page': landing('single-pages'),
    'an old ad page that redirects': (json('content/landing/redirects.json') as { source: string }[]).map((r) => r.source),
    'an old page that redirects': [...original.get('redirects.mjs')!.toString('utf8').matchAll(/(?:both\(|source: )'(\/[^']*)/g)].map((m) => m[1]!),
    'an office': inFolder('content/franchises'),
  };
  const idOf = (p: string) => p.split('/')[1] ?? '';
  const cases = Object.entries(taken).map(([what, paths]) => {
    const others = new Set(Object.entries(taken).filter(([k]) => k !== what).flatMap(([, l]) => l.map(idOf)));
    const id = paths.filter((p) => /^\/[a-z][a-z0-9-]{1,39}\/$/.test(p)).map(idOf).find((x) => !others.has(x) && !['blog', 'events', 'models', 'projects', 'reno'].includes(x));
    check(`A new office: the content has an address that only ${what} uses`, id);
    return [`the address of ${what}`, id ?? 'blog'] as const;
  });
  for (const [what, id] of [
    ...cases,
    ['the address of the blog', 'blog'],
    ['an address with a slash', 'reno/office'],
    ['capital letters', 'Fresno'],
  ] as const) await refused(`A new office with ${what} (${id})`, [400], () => api(superAdmin, 'POST', '/franchises', office(id)), none(id));
  // the posts of the old site are website pages too; one made in the CMS is only a file among the posts
  fs.writeFileSync(path.join(root, 'content/blog-posts/main/a-new-post.json'), '{}');
  const post = await api(superAdmin, 'POST', '/franchises', office('a-new-post'));
  check('A new office with the address of a new blog post: refused (400)', post.status === 400, post.why);
  resetFiles();
  await refused('A new office with a phone that is no number', [400], () => api(superAdmin, 'POST', '/franchises', office('testville', { phone: '12' })), none('testville'));
  await refused('A new office made by a franchise admin', [403], () => api(sacramento, 'POST', '/franchises', office('testville')), none('testville'));

  const good = await api(superAdmin, 'POST', '/franchises', office('testville'));
  check('A new office with a free address: made, with one new file', good.status === 201 && String(changedFiles()) === 'content/franchises/testville.json', `${good.why} ${changedFiles()}`);
  check('A new office with a free address: its pages are there', (await list(superAdmin, 'franchise-pages', is('franchise', 'testville'))).length > 1);
  resetFiles();
});

/** An entry back as it was, also when a failed check left a draft over it */
async function resetFully(slug: string, was: Obj) {
  if (!same(await get(slug, was.id), was) || (await get(slug, was.id, true))._status !== 'published') await payload.update({ collection: slug as never, id: was.id, data: { ...was, _status: 'published' } as never, context: { importing: true }, overrideAccess: true });
}
const allFiles = () => new Map([...read().keys()].map((f) => [f, fs.readFileSync(path.join(root, f))]));
/** The files that are not as in `then` */
const filesSince = (then: Map<string, Buffer>) => [...allFiles()].filter(([f, now]) => !then.get(f)?.equals(now)).map(([f]) => f);
const settingsNow = async (draft = false) => (await api(superAdmin, 'GET', `/globals/site-settings?depth=0${draft ? '&draft=true' : ''}`)).body;
const seoOf = async (post: Obj) => (await list(superAdmin, 'seo-pages', is('path', post.path)))[0]!;
const copiedPost = async (site: string) => (await list(superAdmin, 'posts', `${is('kind', 'wordpress')}&${is('site', site)}&sort=path`))[0]!;

await part('Restore as draft: only a draft is saved, on all 13 screens (CMS41)', async () => {
  const post = await copiedPost('main');
  // a post and its search texts are two linked entries: there the change is one that the other entry has too
  const linked: Record<string, { doc?: Obj; edit?: (d: Obj) => Obj; others: string }> = {
    posts: { doc: post, edit: (d) => ({ h1: `${d.h1} today`, title: `${d.title} today` }), others: 'seo-pages' },
    'seo-pages': { doc: await seoOf(post), others: 'posts' },
    franchises: { others: 'franchise-pages' },
    'franchise-pages': { others: 'franchises' },
  };
  for (const { slug, edit: change } of SCREENS) {
    const { doc = entries.get(slug)!, edit = change, others } = linked[slug] ?? {};
    const around = async () => [...(await list(superAdmin, slug)).filter((d) => d.id !== doc.id).map((d) => [`${slug} ${d.id}`, d] as const), ...(others ? (await list(superAdmin, others)).map((d) => [`${others} ${d.id}`, d] as const) : [])];
    const before = await get(slug, doc.id);
    const start = await around();
    const version = await lastPublished(slug, doc.id);
    const pub = await publish(superAdmin, slug, doc.id, edit(before));
    check(`${slug}: a change is published first`, pub.status === 200 && changedFiles().length > 0, pub.why);
    const files = allFiles();
    const edited = await get(slug, doc.id);
    const neighbours = new Map(await around());

    const r = await api(superAdmin, 'POST', `/${slug}/versions/${version!.id}?draft=true&depth=0`);
    check(`${slug}: "Restore as draft" answers 200`, r.status === 200, r.why);
    check(`${slug}: "Restore as draft" changes no file`, !filesSince(files).length, filesSince(files));
    const now = await get(slug, doc.id);
    check(`${slug}: "Restore as draft" leaves the published entry`, now._status === 'published' && same(now, edited), places(plain(edited), plain(now)));
    const moved = (await around()).filter(([k, d]) => !same(d, neighbours.get(k)!)).map(([k]) => k);
    check(`${slug}: "Restore as draft" leaves the other entries`, !moved.length, moved);
    const draft = await get(slug, doc.id, true);
    // the outline of a website page says what is on the website now, so the draft keeps it
    const values = ({ _status, outline, ...d }: Obj) => d;
    check(`${slug}: the newest version is a draft`, draft._status === 'draft', draft._status);
    check(`${slug}: the draft has the old values`, same(values(draft), values(before)), places(plain(values(before)), plain(values(draft))));

    const again = await publish(superAdmin, slug, doc.id, {});
    check(`${slug}: that draft can be published`, again.status === 200, again.why);
    check(`${slug}: publishing it brings the old file back`, !changedFiles().length, changedFiles());
    const end = await get(slug, doc.id);
    check(`${slug}: publishing it brings the old entry back`, same(end, before), places(plain(before), plain(end)));
    resetFiles();
    await resetFully(slug, before);
    const after = new Map(await around());
    for (const [k, was] of start) if (!same(after.get(k)!, was)) await resetFully(k.slice(0, k.indexOf(' ')), was);
  }
});

await part('Restore as draft: Site settings (CMS41)', async () => {
  const before = await settingsNow();
  const [version] = (await api(superAdmin, 'GET', `/globals/site-settings/versions?${is('version._status', 'published')}&sort=-updatedAt&limit=1&depth=0`)).body.docs as Obj[];
  const pub = await api(superAdmin, 'POST', '/globals/site-settings?depth=0', { main: { ...before.main, projectsText: `${before.main.projectsText} today` }, _status: 'published' });
  check('Site settings: a change is published first', pub.status === 200 && changedFiles().length === 1, pub.why);
  const files = allFiles();
  const edited = await settingsNow();
  const r = await api(superAdmin, 'POST', `/globals/site-settings/versions/${version!.id}?draft=true&depth=0`);
  check('Site settings: "Restore as draft" answers 200', r.status === 200, r.why);
  check('Site settings: "Restore as draft" changes no file', !filesSince(files).length, filesSince(files));
  const now = await settingsNow();
  check('Site settings: "Restore as draft" leaves the published values', now._status === 'published' && same(now, edited), places(plain(edited), plain(now)));
  const draft = await settingsNow(true);
  check('Site settings: the newest version is a draft with the old values', draft._status === 'draft' && same({ main: draft.main, reno: draft.reno }, { main: before.main, reno: before.reno }), draft._status);
  const again = await api(superAdmin, 'POST', '/globals/site-settings?depth=0', { main: draft.main, reno: draft.reno, _status: 'published' });
  check('Site settings: that draft can be published', again.status === 200, again.why);
  check('Site settings: publishing it brings the old file back', !changedFiles().length, changedFiles());
  resetFiles();
  await payload.updateGlobal({ slug: 'site-settings', data: { ...before, _status: 'published' } as never, context: { importing: true } });
});

await part('Restore: a copied post and its search texts, main and Reno (CMS40)', async () => {
  for (const site of ['main', 'reno']) {
    const post = await copiedPost(site);
    const search = await seoOf(post);
    check(`${post.path}: has an entry in Google results`, search);
    const texts = { title: `${post.title} today`, description: `${post.description} Call us today.` };
    for (const [slug, doc, data] of [['posts', post, { ...texts, h1: `${post.h1} today` }], ['seo-pages', search, texts]] as const) {
      const what = `${post.path}, from ${slug}`;
      const version = await lastPublished(slug, doc.id);
      const pub = await publish(superAdmin, slug, doc.id, data);
      check(`${what}: published`, pub.status === 200 && changedFiles().length > 0, pub.why);
      const [p, s] = [await get('posts', post.id), await get('seo-pages', search.id)];
      check(`${what}: both entries have the new search texts`, [p, s].every((d) => d.title === texts.title && d.description === texts.description), [p.title, s.title]);
      const back = await api(superAdmin, 'POST', `/${slug}/versions/${version!.id}?depth=0`);
      check(`${what}: restore answers 200`, back.status === 200, back.why);
      check(`${what}: after restore the files are as before`, !changedFiles().length, changedFiles());
      const [p2, s2] = [await get('posts', post.id), await get('seo-pages', search.id)];
      check(`${what}: after restore the post is as before`, same(p2, post), places(plain(post), plain(p2)));
      check(`${what}: after restore the entry in Google results is as before`, same(s2, search), places(plain(search), plain(s2)));
      resetFiles();
      await resetFully('posts', post);
      await resetFully('seo-pages', search);
    }
  }
});

await part('Unpublish is refused, a draft is still saved (CMS15)', async () => {
  // the refusal says what to do instead, on the screens that have the box and on no other
  const TAKE_OFF = ['projects', 'events', 'posts'];
  const names = (slug: string, why: string) => check(`${slug}: the refusal ${TAKE_OFF.includes(slug) ? 'names' : 'does not name'} "Take off the website"`, /^400 .*Unpublish/.test(why) && why.includes('Take off the website') === TAKE_OFF.includes(slug), why);
  for (const { slug, edit } of SCREENS) {
    const was = entries.get(slug)!;
    const now = () => get(slug, was.id);
    const putBack = () => resetFully(slug, was);
    await refused(`${slug}: Unpublish`, [400], () => api(superAdmin, 'PATCH', `/${slug}/${was.id}?depth=0`, { _status: 'draft' }), now, putBack);
    names(slug, (await api(superAdmin, 'PATCH', `/${slug}/${was.id}?depth=0`, { _status: 'draft' })).why);
    await resetFully(slug, was);
    await refused(`${slug}: Unpublish in bulk`, [400], () => api(superAdmin, 'PATCH', `/${slug}?${is('id', String(was.id))}&depth=0`, { _status: 'draft' }), now, putBack);
    check(`${slug}: still published`, (await now())._status === 'published');
    const draft = await api(superAdmin, 'PATCH', `/${slug}/${was.id}?draft=true&depth=0`, { ...edit(was), _status: 'draft' });
    check(`${slug}: a draft is still saved`, draft.status === 200 && (await get(slug, was.id, true))._status === 'draft', draft.why);
    // the newest version is a draft now: a save without a status would put it in the published one's place
    await refused(`${slug}: a save without a status over a draft`, [400], () => api(superAdmin, 'PATCH', `/${slug}/${was.id}?depth=0`, edit(was)), now, putBack);
    await resetFully(slug, was);
  }
  for (const slug of ['site-settings'] as const) {
    const now = async () => (await api(superAdmin, 'GET', `/globals/${slug}?depth=0`)).body;
    const was = await now();
    const putBack = () => payload.updateGlobal({ slug, data: { ...was, _status: 'published' } as never, context: { importing: true } });
    check(`${slug}: is published`, was._status === 'published', was._status);
    await refused(`${slug}: Unpublish`, [400], () => api(superAdmin, 'POST', `/globals/${slug}?depth=0`, { _status: 'draft' }), now, putBack);
    names(slug, (await api(superAdmin, 'POST', `/globals/${slug}?depth=0`, { _status: 'draft' })).why);
    await putBack();
    const draft = await api(superAdmin, 'POST', `/globals/${slug}?draft=true&depth=0`, { _status: 'draft' });
    check(`${slug}: a draft is still saved`, draft.status === 200 && (await now())._status === 'published' && !changedFiles().length, draft.why);
    await putBack();

    // CMS46: plain restore of a draft version is refused, while "Restore as draft" and plain restore of a published version work
    const versions = async () => (await api(superAdmin, 'GET', `/globals/${slug}/versions?sort=-updatedAt&limit=5&depth=0`)).body.docs as Obj[];
    const pubVersion = (await versions()).find((v) => v.version?._status === 'published');
    if (!pubVersion) throw new Error(`${slug}: no published version`);
    const draftText = `${was.main.projectsText} draft`;
    const savedDraft = await api(superAdmin, 'POST', `/globals/${slug}?draft=true&depth=0`, { main: { ...was.main, projectsText: draftText }, _status: 'draft' });
    const draftVersion = (await versions())[0];
    check(`${slug}: a draft version with edits is saved`, savedDraft.status === 200 && draftVersion?.version?._status === 'draft' && draftVersion.version.main?.projectsText === draftText, savedDraft.why);

    let restoreWhy = '';
    await refused(`${slug}: plain restore of a draft`, [400], async () => {
      const r = await api(superAdmin, 'POST', `/globals/${slug}/versions/${draftVersion!.id}?depth=0`);
      restoreWhy = r.why;
      return r;
    }, now, putBack);
    names(slug, restoreWhy);
    const newestAfter = (await versions())[0];
    check(`${slug}: newest version stays the same draft`, newestAfter?.id === draftVersion!.id && newestAfter?.version?._status === 'draft' && newestAfter?.version?.main?.projectsText === draftText, newestAfter?.id);

    for (const [whoName, who] of [['nobody', null], ['Sacramento admin', sacramento], ['SEO editor', seo]] as const) {
      let why = '';
      await refused(`${slug}: ${whoName} plain-restores a draft`, [403], async () => {
        const r = await api(who, 'POST', `/globals/${slug}/versions/${draftVersion!.id}?depth=0`);
        why = r.why;
        return r;
      }, now, putBack);
      check(`${slug}: ${whoName} gets no Unpublish message`, !why.includes('Unpublish'), why);
    }
    let unpubWhy = '';
    await refused(`${slug}: Sacramento admin unpublishes`, [403], async () => {
      const r = await api(sacramento, 'POST', `/globals/${slug}?depth=0`, { _status: 'draft' });
      unpubWhy = r.why;
      return r;
    }, now, putBack);
    check(`${slug}: Sacramento admin gets no Unpublish message`, !unpubWhy.includes('Unpublish'), unpubWhy);

    const filesBeforeDraftRestore = allFiles();
    const radDraft = await api(superAdmin, 'POST', `/globals/${slug}/versions/${draftVersion!.id}?draft=true&depth=0`);
    check(`${slug}: "Restore as draft" of a draft answers 200`, radDraft.status === 200, radDraft.why);
    check(`${slug}: "Restore as draft" of a draft changes no file`, !filesSince(filesBeforeDraftRestore).length, filesSince(filesBeforeDraftRestore));
    check(`${slug}: "Restore as draft" of a draft leaves the published entry`, same(await now(), was) && (await now())._status === 'published');

    const pub = await api(superAdmin, 'POST', `/globals/${slug}?depth=0`, { main: { ...was.main, projectsText: `${was.main.projectsText} published` }, _status: 'published' });
    check(`${slug}: publishing an edit answers 200`, pub.status === 200 && String(changedFiles()) === 'content/settings/sites.json', pub.why);
    const edited = await now();
    const editedFiles = allFiles();
    const radPub = await api(superAdmin, 'POST', `/globals/${slug}/versions/${pubVersion.id}?draft=true&depth=0`);
    check(`${slug}: "Restore as draft" of a published version answers 200`, radPub.status === 200, radPub.why);
    check(`${slug}: "Restore as draft" of a published version changes no file`, !filesSince(editedFiles).length, filesSince(editedFiles));
    check(`${slug}: "Restore as draft" of a published version leaves the published entry`, same(await now(), edited) && (await now())._status === 'published');
    const plainPub = await api(superAdmin, 'POST', `/globals/${slug}/versions/${pubVersion.id}?depth=0`);
    check(`${slug}: plain restore of a published version answers 200`, plainPub.status === 200, plainPub.why);
    check(`${slug}: plain restore of a published version restores sites.json`, !changedFiles().length, changedFiles());
    check(`${slug}: plain restore of a published version restores the entry`, same(await now(), was) && (await now())._status === 'published');
    resetFiles();
    await putBack();
  }
});

await part('"Take off the website": off and back on, main and Reno (CMS21)', async () => {
  const entryOf = async (slug: string, where: string) => (await list(superAdmin, slug, `${where}&sort=id`))[0];
  const lines = (file: string) => fs.readFileSync(path.join(root, file), 'utf8').split('\n').length;
  for (const [slug, what, where, file] of [
    ['projects', 'an old project, main', is('site', 'main'), /^content\/project-pages\/main\//],
    ['projects', 'an old project, Reno', is('site', 'reno'), /^content\/project-pages\/reno\//],
    ['events', 'an old event, main', is('site', 'main'), /^content\/event-pages\/main\//],
    ['events', 'an old event, Reno', is('site', 'reno'), /^content\/event-pages\/reno\//],
    ['posts', 'an old post, main', `${is('kind', 'wordpress')}&${is('site', 'main')}`, /^content\/blog-posts\/main\//],
    ['posts', 'an old post, Reno', `${is('kind', 'wordpress')}&${is('site', 'reno')}`, /^content\/blog-posts\/reno\//],
    ['posts', 'a Reno guide', is('kind', 'guide'), /^content\/extra\/reno-posts\.json$/],
  ] as const) {
    const was = await entryOf(slug, where);
    check(`${what}: there is one, and it is on the website`, was && !was.hidden, was?.hidden);
    if (!was) continue;
    await refused(`${what}: the Sacramento admin takes it off`, [401, 403, 404], () => publish(sacramento, slug, was.id, { hidden: true }), () => get(slug, was.id), () => resetFully(slug, was));

    const off = await publish(superAdmin, slug, was.id, { hidden: true });
    check(`${what}: taking it off answers 200`, off.status === 200, off.why);
    const files = changedFiles();
    check(`${what}: taking it off changes only its own file`, files.length === 1 && file.test(files[0]!), files);
    const changed = files.flatMap(changedPlaces);
    check(`${what}: taking it off adds one line, "hidden"`, changed.length === 1 && changed[0]!.endsWith('/hidden') && lines(files[0]!) === original.get(files[0]!)!.toString('utf8').split('\n').length + 1, changed);
    const { hidden, ...rest } = await get(slug, was.id);
    const { hidden: _, ...before } = was;
    check(`${what}: the entry stays in the CMS, marked as off`, hidden === true && same(rest, before), places(plain(before), plain(rest)));

    const on = await publish(superAdmin, slug, was.id, { hidden: false });
    check(`${what}: putting it back answers 200`, on.status === 200, on.why);
    check(`${what}: putting it back gives the same file as before`, !changedFiles().length, changedFiles());
    check(`${what}: put back, it is no longer marked as off`, !(await get(slug, was.id)).hidden);
    resetFiles();
    await resetFully(slug, was);
  }
});

await part('Roles: an SEO editor saves no draft outside the search texts', async () => {
  const NO = [401, 403, 404];
  let tried = 0;
  for (const { slug, edit } of SCREENS.filter((s) => !['seo-pages', 'franchise-pages', 'franchises'].includes(s.slug))) {
    const own = slug === 'site-pages' ? await pageOf('sacramento') : (await list(superAdmin, slug, is('franchise', 'sacramento')))[0];
    if (!own) continue; // only the main site or Reno has these
    tried++;
    await refused(`SEO editor saves a draft of a Sacramento entry of ${slug}`, NO, () => api(seo, 'PATCH', `/${slug}/${own.id}?draft=true&depth=0`, { ...edit(own), _status: 'draft' }), () => get(slug, own.id, true), () => resetFully(slug, own));
  }
  check('there is a Sacramento entry to try', tried > 0);
});

await part('Regional Office: a city moves to another office, and back (CMS45)', async () => {
  const FILE = 'content/city-regions.json';
  const TEXTS = 'content/cities/cities.json';
  type Region = { office: string; slug: string; name: string; before?: string[] };
  const regions = (): Record<string, Region> => JSON.parse(fs.readFileSync(path.join(root, FILE), 'utf8')).cities;
  /** Someone changes the list on the website */
  const onSite = (change: (cities: Record<string, Region>) => void) => {
    const data = JSON.parse(fs.readFileSync(path.join(root, FILE), 'utf8'));
    change(data.cities);
    fs.writeFileSync(path.join(root, FILE), `${JSON.stringify(data, null, 1)}\n`);
  };
  const cities = await list(superAdmin, 'client-city-pages', 'sort=path');
  const start = regions();
  check('every city has the office of the website', cities.length > 0 && cities.every((c) => c.office === start[c.path]?.office), cities.find((c) => c.office !== start[c.path]?.office)?.path);
  const of = (source: string, office: string) => cities.find((c) => c.source === source && c.office === office)!;
  const city = of('main', 'sacramento');
  const { slug } = start[city.path]!;
  const at = (office: string) => `/${office}/cities/${slug}/`;
  const now = () => get('client-city-pages', city.id);
  const move = (office: unknown, data: Obj = {}) => publish(superAdmin, 'client-city-pages', city.id, { ...data, office });
  const reset = async () => {
    resetFiles();
    await resetFully('client-city-pages', city);
  };

  // a draft
  const draft = await api(superAdmin, 'PATCH', `/client-city-pages/${city.id}?draft=true&depth=0`, { office: 'stockton', _status: 'draft' });
  check('a draft with another office is saved, and changes no file', draft.status === 200 && (await get('client-city-pages', city.id, true)).office === 'stockton' && !changedFiles().length, draft.why);
  await reset();

  // a text, sent with the same office as the CMS screen does
  const text = await move('sacramento', { intro: `${city.intro} today` });
  check('a text edit with the same office changes only the text file', text.status === 200 && String(changedFiles()) === TEXTS, `${text.why} ${changedFiles()}`);
  await reset();

  // the move, on to a third office, and back
  const version = await lastPublished('client-city-pages', city.id);
  const moved = await move('stockton');
  check('the move answers 200', moved.status === 200, moved.why);
  check('the move changes only city-regions.json', String(changedFiles()) === FILE, changedFiles());
  check('the move changes only the entry of the city', changedPlaces(FILE).length > 0 && changedPlaces(FILE).every((p) => p.startsWith(`/cities/${city.path}/`)), changedPlaces(FILE));
  check('the file keeps its form', fs.readFileSync(path.join(root, FILE), 'utf8') === `${JSON.stringify(JSON.parse(fs.readFileSync(path.join(root, FILE), 'utf8')), null, 1)}\n`);
  check('the entry has the new office and the address before', same(regions()[city.path]!, { ...start[city.path], office: 'stockton', before: [at('sacramento')] }), regions()[city.path]);
  check('the record has the new office and stays on its site', (await now()).office === 'stockton' && (await now()).franchise === city.franchise);
  const files = allFiles();
  check('publishing again changes nothing', (await publish(superAdmin, 'client-city-pages', city.id, {})).status === 200 && !filesSince(files).length);
  await move('walnut-creek');
  check('a second move keeps both earlier addresses', same(regions()[city.path]!, { ...start[city.path], office: 'walnut-creek', before: [at('sacramento'), at('stockton')] }), regions()[city.path]);
  await move('stockton');
  const back = await move('sacramento');
  check('moved back, the current address is not in "before"', back.status === 200 && same(regions()[city.path]!, { ...start[city.path], before: [at('walnut-creek'), at('stockton')] }), regions()[city.path]);
  await reset();
  await move('stockton');
  await move('sacramento');
  check('there and back: "before" has only the other office', String(regions()[city.path]!.before) === at('stockton'), regions()[city.path]);
  await reset();

  // older versions
  await move('stockton');
  const moveFiles = allFiles();
  const asDraft = await api(superAdmin, 'POST', `/client-city-pages/versions/${version!.id}?draft=true&depth=0`);
  check('"Restore as draft" of the old office changes no file', asDraft.status === 200 && !filesSince(moveFiles).length && (await now()).office === 'stockton', asDraft.why);
  const restored = await api(superAdmin, 'POST', `/client-city-pages/versions/${version!.id}?depth=0`);
  check('Restore of a version with another office moves the city back', restored.status === 200 && regions()[city.path]!.office === 'sacramento' && String(regions()[city.path]!.before) === at('stockton') && (await now()).office === 'sacramento', restored.why);
  await reset();
  await move('stockton');
  const lastOne = () => onSite((all) => Object.entries(all).forEach(([p, c]) => { if (p !== city.path && c.office === 'stockton') c.office = 'san-jose'; }));
  lastOne();
  const kept = allFiles();
  const notRestored = await api(superAdmin, 'POST', `/client-city-pages/versions/${version!.id}?depth=0`);
  check('Restore follows the rules of a move', notRestored.status === 400 && !filesSince(kept).length && (await now()).office === 'stockton', notRestored.why);
  await reset();

  // not loaded: the record as it is after the migration, before the import
  const unloaded = () => payload.update({ collection: 'client-city-pages', id: city.id, data: { office: null, _status: 'published' } as never, context: { importing: true }, overrideAccess: true });
  await unloaded();
  const emptied = await publish(superAdmin, 'client-city-pages', city.id, { intro: `${city.intro} today` });
  check('an empty office changes nothing in city-regions.json', emptied.status === 200 && String(changedFiles()) === TEXTS, `${emptied.why} ${changedFiles()}`);
  await reset();
  await unloaded();
  await refused('a move of a city whose office was not loaded', [409], () => move('stockton'), now);
  await reset();
  await refused('a move together with a refused text', [400], () => move('stockton', { intro: '' }), now, reset);

  // refused with 400
  const renoCity = of('reno', 'reno');
  const tahoe = of('office', 'reno');
  for (const [what, doc, office] of [
    ['to an unknown office', city, 'fresno'],
    ['to Reno', city, 'reno'],
    ['from Reno', renoCity, 'sacramento'],
    ['of a California town of the Reno office', tahoe, 'sacramento'],
  ] as const) await refused(`a move ${what}`, [400], () => publish(superAdmin, 'client-city-pages', doc.id, { office, intro: `${doc.intro} today` }), () => get('client-city-pages', doc.id), (was) => resetFully('client-city-pages', was));
  for (const [what, doc, office] of [['an unknown office', city, 'fresno'], ['Reno for a California city', city, 'reno'], ['a California office for a Reno city', renoCity, 'sacramento']] as const) {
    const r = await api(superAdmin, 'PATCH', `/client-city-pages/${doc.id}?draft=true&depth=0`, { office, _status: 'draft' });
    check(`a draft with ${what}: refused (400)`, r.status === 400 && (await get('client-city-pages', doc.id, true)).office === doc.office, r.why);
  }
  const other = cities.find((c) => c.office === 'stockton')!;
  for (const [what, change] of [
    ['to an address another city has', (all) => { all[other.path]!.slug = slug; }],
    ['to an address another city had', (all) => { all[other.path]!.before = [at('stockton')]; }],
    ['of the last city of an office', (all) => { for (const [p, c] of Object.entries(all)) if (p !== city.path && c.office === 'sacramento') c.office = 'san-jose'; }],
  ] as [string, (all: Record<string, Region>) => void][]) {
    onSite(change);
    const was = allFiles();
    const r = await move('stockton', { intro: `${city.intro} today` });
    check(`a move ${what}: refused (400)`, r.status === 400, r.why);
    check(`a move ${what}: no file and no entry changes`, !filesSince(was).length && same(await now(), city), filesSince(was));
    await reset();
  }

  // someone else moved the city on the website
  onSite((all) => { all[city.path]!.office = 'walnut-creek'; });
  const newer = allFiles();
  const clash = await move('stockton');
  check('a move over a newer office of the website: refused (409)', clash.status === 409 && !filesSince(newer).length, clash.why);
  const keeps = await move('sacramento', { intro: `${city.intro} today` });
  check('a text edit keeps the newer office of the website', keeps.status === 200 && String(filesSince(newer)) === TEXTS && (await now()).office === 'walnut-creek', keeps.why);
  await reset();

  // the second file cannot be written
  const store = contentStore();
  const write = store.write;
  for (const [what, error, status] of [['changed meanwhile', new ConflictError('changed'), 409], ['not written', new Error('GitHub write: 502'), 500]] as const) {
    store.write = (file, ...rest) => (file === FILE ? Promise.reject(error) : write.call(store, file, ...rest));
    const change = { intro: `${city.intro} today` };
    const half = await move('stockton', change).finally(() => { store.write = write; });
    check(`city-regions.json ${what}: ${status}, and the message says what was saved`, half.status === status && /Saved: the texts of the city\. Not saved: the move/.test(half.why) && String(changedFiles()) === TEXTS, half.why);
    const again = await move('stockton', change);
    check(`city-regions.json ${what}: publishing again finishes the move`, again.status === 200 && regions()[city.path]!.office === 'stockton' && String(changedFiles()) === String([TEXTS, FILE].sort()), again.why);
    await reset();
  }

  // the other roles
  for (const [name, who] of [['Sacramento admin', sacramento], ['Reno admin', reno], ['SEO editor', seo]] as const)
    await refused(`${name} moves a city of the main site`, [403, 404], () => publish(who, 'client-city-pages', city.id, { office: 'stockton' }), now, reset);
  const nowReno = () => get('client-city-pages', renoCity.id);
  await publish(reno, 'client-city-pages', renoCity.id, { office: 'sacramento' });
  check('Reno admin cannot change the office of a Reno city', (await nowReno()).office === 'reno' && !changedFiles().length, changedFiles());
  const own = await publish(reno, 'client-city-pages', renoCity.id, { office: 'reno', intro: `${renoCity.intro} today` });
  check('Reno admin edits a text, sent with the same office', own.status === 200 && String(changedFiles()) === 'content/extra/reno-cities.json', own.why);
  check('Reno admin sees the office', (await list(reno, 'client-city-pages')).every((c) => c.office === 'reno'));
  resetFiles();
  await resetFully('client-city-pages', renoCity);
});

await part('Blog: publish on a date (CMS34)', async () => {
  const SECRET = 'a-secret-for-the-tests-only';
  const wasSecret = process.env.CRON_SECRET;
  const cron = async (authorization?: string) => {
    const res = await handleEndpoints({ config, request: new Request('http://localhost/api/posts/publish-due', { headers: authorization ? { authorization } : {} }) });
    return { status: res.status, body: (await res.json()) as Obj };
  };
  const run = () => cron(`Bearer ${SECRET}`);
  const draft = (who: User, id: unknown, data: Obj) => api(who, 'PATCH', `/posts/${id}?depth=0&draft=true`, { ...data, _status: 'draft' });
  const soon = () => new Date(Date.now() + 1500).toISOString();
  const later = new Date(Date.now() + 86_400_000).toISOString();
  const due = () => new Promise((r) => setTimeout(r, 1700));
  const now = (id: unknown) => get('posts', id, true);
  const text = (f: string) => fs.readFileSync(path.join(root, f), 'utf8');
  const [post] = await list(superAdmin, 'posts', `${is('kind', 'wordpress')}&${is('site', 'main')}&sort=path`);
  const [renoPost] = await list(superAdmin, 'posts', `${is('kind', 'wordpress')}&${is('site', 'reno')}&sort=path`);
  const file = `content/blog-posts/main/${post!.slug}.json`;
  const put = async (was: Obj) => {
    resetFiles();
    await payload.update({ collection: 'posts', id: was.id, data: { ...was, _status: 'published' } as never, context: { importing: true }, overrideAccess: true });
  };
  try {
    // switched off: nothing runs, no date can be set, the rest works
    for (const off of ['', 'short']) {
      process.env.CRON_SECRET = off;
      check(`without a good CRON_SECRET (“${off}”) the address answers 401`, (await cron(`Bearer ${off}`)).status === 401 && (await cron()).status === 401);
      const r = await draft(superAdmin, post!.id, { publishAt: later });
      check('without it a date is refused', r.status === 400 && /switched off/.test(r.why), r.why);
      check('without it a draft is still saved', (await draft(superAdmin, post!.id, { h1: `${post!.h1} draft` })).status === 200);
      await put(post!);
    }
    process.env.CRON_SECRET = SECRET;

    // the date itself
    for (const [what, data, why] of [
      ['a time in the past', { publishAt: new Date(Date.now() - 60_000).toISOString() }, /in the past/],
      ['no date', { publishAt: 'tomorrow' }, /./],
      ['a date with “Take off the website”', { publishAt: later, hidden: true }, /Only publishing/],
    ] as [string, Obj, RegExp][]) await refused(`Publish on a date, ${what}`, [400], async () => { const r = await draft(superAdmin, post!.id, data); if (!why.test(r.why)) r.why = `another reason: ${r.why}`; return r; }, () => now(post!.id), put);
    await refused('Publish with a date in the field', [400], () => publish(superAdmin, 'posts', post!.id, { publishAt: later, h1: 'Now' }), () => now(post!.id), put);
    for (const [who, name] of [[sacramento, 'another franchise'], [seo, 'an SEO editor'], [reno, 'Reno on a post of the main site'], [null, 'nobody']] as [User, string][])
      await refused(`Set a date as ${name}`, [401, 403, 404], () => draft(who, post!.id, { publishAt: later }), () => now(post!.id), put);

    // set, change, remove
    check('a date is saved', (await draft(superAdmin, post!.id, { publishAt: later, h1: `${post!.h1} later` })).status === 200 && (await now(post!.id)).publishAt === later);
    const next = new Date(Date.parse(later) + 3_600_000).toISOString();
    check('a date is changed', (await draft(superAdmin, post!.id, { publishAt: next })).status === 200 && (await now(post!.id)).publishAt === next);
    check('a date is kept by another edit', (await draft(superAdmin, post!.id, { h1: `${post!.h1} again` })).status === 200 && (await now(post!.id)).publishAt === next);
    await draft(superAdmin, post!.id, { publishBy: 999, publishProblem: 'x' });
    const own = await now(post!.id);
    check('who set it cannot be sent', own.publishBy !== 999 && !own.publishProblem, own);
    check('“Take off the website” cannot be added to a date', (await draft(superAdmin, post!.id, { hidden: true })).status === 400);
    check('Publish is refused while a date is set', (await publish(superAdmin, 'posts', post!.id, {})).status === 400);
    check('a run before the time does nothing', JSON.stringify((await run()).body) === '{"published":0,"refused":0}' && !changedFiles().length);
    check('a date is removed', (await draft(superAdmin, post!.id, { publishAt: null })).status === 200 && !(await now(post!.id)).publishAt && !(await now(post!.id)).publishBy);
    await put(post!);

    // published, once, with the date of the post as the editor left it
    await draft(superAdmin, post!.id, { publishAt: soon(), h1: `${post!.h1} on time` });
    await due();
    check('a wrong secret runs nothing', (await cron('Bearer another-secret-that-is-long')).status === 401 && (await cron(SECRET)).status === 401 && (await cron()).status === 401 && !changedFiles().length);
    const [a, b] = await Promise.all([run(), run()]);
    check('two runs at once publish it once', a.body.published + b.body.published === 1 && a.body.refused + b.body.refused === 0, [a, b]);
    check('a third run does nothing', (await run()).body.published === 0);
    check('only the file of the post changes', JSON.stringify(changedFiles()) === JSON.stringify([file]), changedFiles());
    check('its text is on the website, its own date is as it was', JSON.parse(text(file)).title === `${post!.h1} on time` && JSON.parse(text(file)).date === post!.date);
    const published = await get('posts', post!.id);
    check('the post is published and has no date any more', published._status === 'published' && published.h1 === `${post!.h1} on time` && !published.publishAt && !published.publishBy && !published.publishProblem, published);
    // an old version with a date brings its text, not the date
    const old = (await list(superAdmin, 'posts/versions', `${is('parent', String(post!.id))}&sort=-updatedAt`)).find((v) => v.version._status === 'draft')!;
    await payload.db.updateVersion({ collection: 'posts', id: old.id, versionData: { ...old, version: { ...old.version, publishAt: later } } as never });
    const restored = await api(superAdmin, 'POST', `/posts/versions/${old.id}?draft=true`);
    check('“Restore as draft” does not bring a date back', restored.status === 200 && !(await now(post!.id)).publishAt, restored.why);
    await put(post!);

    // a post never published before, by the Reno admin
    const made = await api(reno, 'POST', '/posts?depth=0&draft=true', { site: 'reno', h1: 'A post for a date', title: 'A post for a date', description: 'A post that is published on its date by the tests of the CMS, and by nobody else.', category: 'Laws & Permits', date: 'December 25, 2026', photo: renoPost!.photo, photoAlt: 'A house', body: [{ id: 'section-0', title: '', html: '<p>Hello</p>' }], publishAt: soon(), _status: 'draft' });
    check('a new post is saved with a date', made.status === 201, made.why);
    await due();
    const first = await run();
    check('a new post is published on its date', first.body.published === 1 && fs.existsSync(path.join(root, 'content/blog-posts/reno/a-post-for-a-date.json')), [first, (await now(made.body.doc.id)).publishProblem]);
    resetFiles();
    await payload.delete({ collection: 'posts', id: made.body.doc.id, overrideAccess: true });

    // refused at its time: said on the post, not tried again
    const says = async (what: string, was: Obj, why: RegExp) => {
      await due();
      const files = JSON.stringify(changedFiles());
      const r = await run();
      const d = await now(was.id);
      check(`${what}: refused, and the website stays`, r.body.refused === 1 && r.body.published === 0 && JSON.stringify(changedFiles()) === files, [r, changedFiles()]);
      check(`${what}: still a draft, with the reason`, d._status === 'draft' && !d.publishAt && /^Not published on /.test(d.publishProblem) && why.test(d.publishProblem), d.publishProblem);
      check(`${what}: not tried again`, JSON.stringify((await run()).body) === '{"published":0,"refused":0}');
    };
    await draft(superAdmin, post!.id, { publishAt: soon(), description: 'Too short' });
    await says('A bad text (400)', post!, /at least 50 characters/);
    check('a new date takes the reason away', (await draft(superAdmin, post!.id, { publishAt: later })).status === 200 && !(await now(post!.id)).publishProblem);
    await put(post!);
    await draft(superAdmin, post!.id, { publishAt: soon(), h1: `${post!.h1} here` });
    fs.writeFileSync(path.join(root, file), JSON.stringify({ ...JSON.parse(text(file)), title: 'Changed on the website' }, null, 2) + '\n');
    await says('Changed on the website meanwhile (409)', post!, /someone changed this/);
    await put(post!);
    // the right to publish is looked at again
    const { docs: [who] } = await payload.find({ collection: 'users', where: { email: { equals: 'reno@example.test' } }, overrideAccess: true });
    const setUser = (data: Obj) => payload.update({ collection: 'users', id: who!.id, data: data as never, overrideAccess: true });
    const rights = { role: 'franchise_admin', sites: ['reno'] };
    for (const [what, lost] of [['The user has another role now', { role: 'seo_editor' }], ['The user has another franchise now', { sites: ['sacramento'] }]] as [string, Obj][]) {
      check(`${what}: the date was set`, (await draft(reno, renoPost!.id, { publishAt: soon(), h1: `${renoPost!.h1} x` })).status === 200);
      await setUser(lost);
      await says(what, renoPost!, /may not publish this post/);
      await setUser(rights);
      await put(renoPost!);
    }
  } finally {
    if (wasSecret === undefined) delete process.env.CRON_SECRET;
    else process.env.CRON_SECRET = wasSecret;
    await put(post!);
    await put(renoPost!);
  }
});

await part('Blog: categories (CMS34)', async () => {
  const FILE = 'content/settings/blog-categories.json';
  const url = '/globals/blog-categories?depth=0';
  const now = async () => (await api(superAdmin, 'GET', url)).body;
  const was = await now();
  const names = was.categories.map((c: Obj) => c.name) as string[];
  const save = (who: User, list: string[]) => api(who, 'POST', url, { categories: list.map((name) => ({ name })) });
  const put = () => payload.updateGlobal({ slug: 'blog-categories', data: { categories: names.map((name) => ({ name })) }, context: { importing: true }, overrideAccess: true });
  const [post] = await list(superAdmin, 'posts', `${is('kind', 'wordpress')}&${is('site', 'main')}&sort=path`);
  check('the six of today', names.length === 6 && JSON.stringify(JSON.parse(original.get(FILE)!.toString('utf8'))) === JSON.stringify(names), names);
  for (const [who, name] of [[reno, 'a franchise admin'], [seo, 'an SEO editor'], [null, 'nobody']] as [User, string][]) await refused(`Add a category as ${name}`, [401, 403], () => save(who, [...names, 'Tiny Homes']), now, put);
  check('others can read the list, to choose', (await api(reno, 'GET', url)).body.categories?.length === 6);
  for (const [what, name] of [['an empty name', '  '], ['the same name', names[0]!], ['the same with other capitals', names[0]!.toUpperCase()], ['the same with other signs', 'Cost -- Financing'], ['the name of a button', 'Featured'], ['code', '<script>x</script>'], ['only signs', '&&'], ['a Nevada licence', 'Nevada Licensed Builders']])
    await refused(`Add ${what}`, [400], () => save(superAdmin, [...names, name!]), now, put);
  await refused('Remove a category that posts have', [400], () => save(superAdmin, names.slice(1)), now, put);
  await refused('Rename a category that posts have', [400], () => save(superAdmin, ['Costs', ...names.slice(1)]), now, put);
  await refused('Remove all', [400], () => save(superAdmin, []), now, put);
  await refused('A post with a category that is not in the list', [400], () => publish(superAdmin, 'posts', post!.id, { category: 'Tiny Homes' }), () => get('posts', post!.id), () => resetEntry('posts', post!));

  const added = await save(superAdmin, [...names, 'Tiny  Homes ']);
  check('a category is added', added.status === 200, added.why);
  check('only the list changes', JSON.stringify(changedFiles()) === JSON.stringify([FILE]) && JSON.stringify(JSON.parse(fs.readFileSync(path.join(root, FILE), 'utf8'))) === JSON.stringify([...names, 'Tiny Homes']), changedFiles());
  check('a post can have it', (await publish(superAdmin, 'posts', post!.id, { category: 'Tiny Homes' })).status === 200);
  check('it cannot be removed while a published post has it', (await save(superAdmin, names)).status === 400);
  await publish(superAdmin, 'posts', post!.id, { category: post!.category });
  await api(superAdmin, 'PATCH', `/posts/${post!.id}?draft=true`, { category: 'Tiny Homes', _status: 'draft' });
  check('nor while a draft has it', (await save(superAdmin, names)).status === 400);
  await payload.update({ collection: 'posts', id: post!.id, data: { ...post!, _status: 'published' } as never, context: { importing: true }, overrideAccess: true });
  fs.writeFileSync(path.join(root, FILE), JSON.stringify([...names, 'Tiny Homes', 'From GitHub'], null, 2) + '\n');
  check('a list changed on the website is not overwritten (409)', (await save(superAdmin, names)).status === 409 && /From GitHub/.test(fs.readFileSync(path.join(root, FILE), 'utf8')));
  fs.writeFileSync(path.join(root, FILE), JSON.stringify([...names, 'Tiny Homes'], null, 2) + '\n');
  const removed = await save(superAdmin, names);
  check('a category no post has is removed, and the file is as before', removed.status === 200 && !changedFiles().includes(FILE), [removed.why, changedFiles()]);
  resetFiles();
  await put();
});

await part('Blog: tags stay in the CMS (CMS34)', async () => {
  const [post] = await list(superAdmin, 'posts', `${is('kind', 'wordpress')}&${is('site', 'reno')}&sort=path`);
  const saved = await publish(reno, 'posts', post!.id, { tags: [' kitchen ', 'Kitchen', '', 'to  check'] });
  check('tags are saved, tidied', saved.status === 200 && JSON.stringify((await get('posts', post!.id)).tags) === '["Kitchen","to check"]', (await get('posts', post!.id)).tags);
  check('no file changes', !changedFiles().length, changedFiles());
  check('the list can be filtered by a tag', (await list(superAdmin, 'posts', 'where[tags][in][0]=Kitchen')).map((d) => d.id).join() === String(post!.id));
  check('the list can be searched by a tag', (await list(superAdmin, 'posts', 'where[or][0][tags][like]=to check')).map((d) => d.id).join() === String(post!.id));
  await refused('Tags as another franchise', [403, 404], () => publish(sacramento, 'posts', post!.id, { tags: ['x'] }), () => get('posts', post!.id));
  await publish(reno, 'posts', post!.id, { h1: `${post!.h1} edited` });
  check('another edit keeps them, and they are not in the file', (await get('posts', post!.id)).tags?.length === 2 && !fs.readFileSync(path.join(root, `content/blog-posts/reno/${post!.slug}.json`), 'utf8').includes('to check'));
  resetFiles();
  await payload.update({ collection: 'posts', id: post!.id, data: { ...post!, tags: [], _status: 'published' } as never, context: { importing: true }, overrideAccess: true });
});

// ---- CMS31: Menu and footer, Redirects

/** What both screens do the same way: `edit` changes one value, `bad` is refused */
async function fileScreen(slug: string, FILE: string, edit: (d: Obj) => Obj, bad: Obj) {
  const url = `/globals/${slug}`;
  const now = async (draft = false) => (await api(superAdmin, 'GET', `${url}?depth=0${draft ? '&draft=true' : ''}`)).body;
  const start = await now();
  const save = (who: User, data: Obj, draft = false) => api(who, 'POST', `${url}?depth=0${draft ? '&draft=true' : ''}`, { ...data, _status: draft ? 'draft' : 'published' });
  const reset = async () => { resetFiles(); await payload.updateGlobal({ slug: slug as 'redirects', data: { ...start, _status: 'published' } as never, context: { importing: true }, overrideAccess: true }); };
  const versions = async (status: string) => (await api(superAdmin, 'GET', `${url}/versions?depth=0&limit=50&sort=-updatedAt&${is('version._status', status)}`)).body.docs as Obj[];
  check(`${slug}: loaded from the website`, Boolean(start.fileSha) && start._status === 'published', start);

  for (const [name, who] of [['nobody', null], ['Sacramento admin', sacramento], ['Reno admin', reno], ['SEO editor', seo]] as const) {
    await refused(`${name} publishes ${slug}`, [401, 403], () => save(who, edit(start)), now, reset);
    await refused(`${name} saves a draft of ${slug}`, [401, 403], () => save(who, edit(start), true), () => now(true), reset);
    check(`${name} does not see ${slug}`, [401, 403].includes((await api(who, 'GET', url)).status) && [401, 403].includes((await api(who, 'GET', `${url}/versions`)).status));
  }

  // a draft, also a wrong one, writes nothing
  const wrong = await save(superAdmin, bad, true);
  check(`${slug}: any draft is saved, and no file changes`, wrong.status === 200 && !changedFiles().length, wrong.why);
  await refused(`${slug}: that draft is published`, [400], () => save(superAdmin, {}), now, reset);
  await reset();
  const draft = await save(superAdmin, edit(start), true);
  check(`${slug}: a draft changes neither a file nor the published entry`, draft.status === 200 && !changedFiles().length && same(await now(), start) && !same(await now(true), start), draft.why);
  const [draftVersion] = await versions('draft');
  await reset();
  await refused(`${slug}: plain Restore of a draft`, [400], () => api(superAdmin, 'POST', `${url}/versions/${draftVersion!.id}`), now, reset);
  await refused(`${slug}: Unpublish`, [400], () => api(superAdmin, 'POST', url, { _status: 'draft' }), now, reset);
  await reset();

  // publish: its own file; a tab opened before that is refused, also its draft
  const [version] = await versions('published');
  const pub = await save(superAdmin, { ...edit(start), fileSha: start.fileSha });
  check(`${slug}: publish changes only its own file`, pub.status === 200 && String(changedFiles()) === FILE, `${pub.why} ${changedFiles()}`);
  const text = fs.readFileSync(path.join(root, FILE), 'utf8');
  const old = await save(superAdmin, { ...edit(start), fileSha: start.fileSha });
  const oldDraft = await save(superAdmin, { ...edit(start), fileSha: start.fileSha }, true);
  check(`${slug}: an older tab gets 409, publish and draft`, old.status === 409 && oldDraft.status === 409 && fs.readFileSync(path.join(root, FILE), 'utf8') === text, [old.why, oldDraft.why]);
  const asDraft = await api(superAdmin, 'POST', `${url}/versions/${version!.id}?draft=true`);
  check(`${slug}: “Restore as draft” writes nothing`, asDraft.status === 200 && fs.readFileSync(path.join(root, FILE), 'utf8') === text && same(await now(true), { ...start, source: text, _status: 'draft', outline: (await now(true)).outline }), asDraft.why);
  const fromDraft = await save(superAdmin, {});
  check(`${slug}: and it can be published: the file is as at the start, byte for byte`, fromDraft.status === 200 && !changedFiles().length, fromDraft.why);
  await save(superAdmin, edit(start));
  const back = await api(superAdmin, 'POST', `${url}/versions/${version!.id}`);
  check(`${slug}: Restore puts the file back, byte for byte`, back.status === 200 && !changedFiles().length && same(await now(), start), back.why);
  const after = await save(superAdmin, edit(await now()));
  check(`${slug}: it can be published after a Restore`, after.status === 200 && String(changedFiles()) === FILE, after.why);
  await reset();

  // the file changed elsewhere
  fs.writeFileSync(path.join(root, FILE), `${original.get(FILE)!.toString('utf8').trimEnd()}\n\n`);
  const clash = await save(superAdmin, edit(start));
  check(`${slug}: a file changed elsewhere gives 409 and stays`, clash.status === 409 && fs.readFileSync(path.join(root, FILE), 'utf8').endsWith('\n\n') && same(await now(), start), clash.why);
  await reset();
  const store = contentStore();
  const write = store.write;
  store.write = async () => { throw new ConflictError('changed'); };
  await refused(`${slug}: changed at the same moment`, [409], () => save(superAdmin, edit(start)).finally(() => { store.write = write; }), now, reset);
  // a request without a status is a publish as well: the entry and the file never differ
  const plainSave = await api(superAdmin, 'POST', url, edit(start));
  check(`${slug}: a save without a status does not leave the file behind`, plainSave.status === 200 ? String(changedFiles()) === FILE : same(await now(), start) && !changedFiles().length, plainSave.why);
  await reset();
  return { start, now, save, reset };
}

await part('Menu and footer (CMS31)', async () => {
  for (const [site, FILE] of [['main', 'content/settings/menus.json'], ['reno', 'content/settings/menus-reno.json']] as const) {
    const at = '/menu/about-us/items/careers/text';
    const { start, now, save, reset } = await fileScreen(`menu-${site}`, FILE, (d) => ({ values: { ...d.values, [at]: 'Work with us' } }), { values: { [at]: '<b>x</b>' } });
    const put = (values: Obj) => save(superAdmin, { values: { ...start.values, ...values } });
    const link = '/menu/contact/address';
    const base = site === 'reno' ? '/reno' : '';
    check(`menu-${site}: the screen shows what cannot be changed`, /only in the computer menu/.test(JSON.stringify(start.outline)) && /opens a pop-up/.test(JSON.stringify(start.outline)) && /in the phone menu/.test(JSON.stringify(start.outline)));
    for (const [what, values, why] of [
      ['an empty text', { [at]: ' ' }, /is empty/],
      ['code', { [at]: 'Jobs <script>x</script>' }, /signs < and >|code/],
      ['a code for a sign', { [at]: 'Jobs &amp; more' }, /code/],
      ['a shortcode', { [at]: '[gallery id="1"]' }, /code/],
      ['a Nevada licence', { [at]: 'Licensed in Nevada' }, /Nevada licence/],
      ['a Nevada licence, short', { '/footerMarquee/250-adus-built-across-california/text': 'Licensed NV Contractor #1094866' }, /Nevada licence/],
      ['a page that does not exist', { [link]: '/no-such-page/' }, /not a page/],
      ['an old address', { [link]: `${base}/contact/` }, /old address.*Use/],
      ['the old address of a city', { [link]: '/cities/davis-adu-builder/' }, /old address/],
      ['http', { [link]: 'http://example.com/' }, /https/],
      ['another kind of address', { [link]: 'javascript:alert(1)' }, /must be|https/],
      ['a new item', { '/menu/new/text': 'New' }, /cannot be added/],
      ['a link for a pop-up', { '/buttons/menu/address': '/about-us/' }, /cannot be added/],
      ['another place in the phone menu', { '/menu/adu-models/phone/place': '1' }, /cannot be added/],
      ['another id', { '/menu/contact/id': 'x' }, /cannot be added/],
    ] as [string, Obj, RegExp][]) await refused(`menu-${site} with ${what}`, [400], async () => { const r = await put(values); if (!why.test(r.why)) r.status = 0; return r; }, now, reset);
    await refused(`menu-${site} without texts`, [400], () => save(superAdmin, { values: 'x' }), now, reset);
    for (const [what, value, saved] of [['a page, typed without the last “/”', `${base}/faq`, `${base}/faq/`], ['an https address', 'https://example.com/a?b=c', 'https://example.com/a?b=c'], ['a city page at its office', '/sacramento/cities/davis/', '/sacramento/cities/davis/']] as const) {
      const r = await put({ [link]: value });
      check(`menu-${site}: a link to ${what}`, r.status === 200 && String(changedPlaces(FILE).length) === '1' && (await now()).values[link] === saved, r.why);
      await reset();
    }
    // a value that is not sent stays; nothing can be removed
    const one = await save(superAdmin, { values: { [at]: '  Work   with us ' } });
    check(`menu-${site}: only the sent text changes, on one line`, one.status === 200 && changedPlaces(FILE).length === 1 && Object.keys((await now()).values).length === Object.keys(start.values).length && (await now()).values[at] === 'Work with us', one.why);
    await reset();
  }
});

await part('Redirects (CMS31)', async () => {
  const FILE = 'content/settings/redirects.json';
  const rows = (...pairs: [string, string][]) => ({ list: pairs.map(([from, to]) => ({ from, to })) });
  const { now, save, reset } = await fileScreen('redirects', FILE, () => rows(['/an-old-page/', '/about-us/']), rows(['/about-us/', '/faq/']));
  for (const [what, data, why] of [
    ['the old address of a page', rows(['/about-us/', '/faq/']), /is a page/],
    ['the address of a page in capitals', rows(['/About-Us/', '/faq/']), /is a page/],
    ['an office page', rows(['/sacramento/about-us/', '/faq/']), /is a page/],
    ['a city page', rows(['/sacramento/cities/davis/', '/faq/']), /is a page/],
    ['an address that redirects in code', rows(['/contact/', '/faq/']), /already leads to \/contact-us\//],
    ['an old ad page', rows(['/general-landing-old/', '/faq/']), /already leads/],
    ['an address a pattern in code catches', rows(['/blog/page/3/', '/faq/']), /already leads/],
    ['an office address that leads to the main site', rows(['/sacramento/some-page/', '/faq/']), /already leads/],
    ['the earlier address of a city', rows(['/cities/davis-adu-builder/', '/faq/']), /already leads to \/sacramento\/cities\/davis\//],
    ['a file of the website', rows(['/wp/js/app.js', '/faq/']), /used by the website/],
    ['a page that does not exist', rows(['/old/', '/no-such-page/']), /not a page/],
    ['another website', rows(['/old/', 'https://example.com/']), /this website/],
    ['itself', rows(['/old/', '/old']), /itself/],
    ['a chain in the list', rows(['/old/', '/about-us/'], ['/older/', '/old/']), /chain/],
    ['a circle in the list', rows(['/old/', '/older/'], ['/older/', '/old/']), /circle/],
    ['a chain with the code', rows(['/old/', '/contact/']), /old address.*Use \/contact-us\//],
    ['a chain with an earlier city address', rows(['/old/', '/cities/davis-adu-builder/']), /Use \/sacramento\/cities\/davis\//],
    ['the same old address twice', rows(['/old/', '/faq/'], ['/OLD/', '/about-us/']), /twice/],
    ['a name for a part', rows(['/old/:name/', '/faq/']), /patterns/],
    ['a star', rows(['/old*/', '/faq/']), /patterns/],
    ['a group', rows(['/(old)/', '/faq/']), /patterns/],
    ['no old address', rows(['', '/faq/']), /empty/],
    ['no new address', { list: [{ from: '/old/' }] }, /empty/],
  ] as [string, Obj, RegExp][]) await refused(`Redirects: ${what}`, [400], async () => { const r = await save(superAdmin, data); if (!why.test(r.why)) r.status = 0; return r; }, now, reset);
  await refused('Redirects: no list', [400], () => save(superAdmin, { list: 'x' }), now, reset);

  // a city moved in the CMS: the address it had yesterday leads to its page of now
  const REGIONS = 'content/city-regions.json';
  const regions = JSON.parse(original.get(REGIONS)!.toString('utf8')) as Obj;
  Object.assign(regions.cities['/cities/davis-adu-builder/'], { office: 'stockton', before: ['/sacramento/cities/davis/'] });
  fs.writeFileSync(path.join(root, REGIONS), JSON.stringify(regions, null, 1) + '\n');
  for (const [what, data] of [['from', rows(['/sacramento/cities/davis/', '/faq/'])], ['to', rows(['/old/', '/sacramento/cities/davis/'])]] as const) {
    const r = await save(superAdmin, data);
    check(`Redirects: ${what} an address a moved city had: refused`, r.status === 400 && /\/stockton\/cities\/davis\//.test(r.why), r.why);
  }
  await reset();

  // tidied: the website's name, readable letters, the last "/"
  const good = await save(superAdmin, rows(['https://imkatconstruction.com/an-old-page', '/reno'], ['/Old%20File.html', '/faq/'].map((x) => x.replace('%20', '-')) as [string, string]));
  check('Redirects: a pasted address is tidied', good.status === 200 && fs.readFileSync(path.join(root, FILE), 'utf8') === JSON.stringify([{ from: '/an-old-page/', to: '/reno/' }, { from: '/Old-File.html', to: '/faq/' }], null, 2) + '\n', good.why);
  await reset();

  // nothing new can be made at an old address, and a city cannot move there
  const made = await save(superAdmin, rows(['/project/a-test-home/', '/faq/'], ['/a-test-post/', '/faq/'], ['/testville/about-us/', '/faq/'], ['/stockton/cities/davis/', '/faq/']));
  check('Redirects: four old addresses', made.status === 200, made.why);
  const then = allFiles();
  const [city] = await list(superAdmin, 'client-city-pages', is('path', '/cities/davis-adu-builder/'));
  const move = await publish(superAdmin, 'client-city-pages', city!.id, { office: 'stockton' });
  check('a city cannot move to an address that redirects', move.status === 400 && /Redirects/.test(move.why) && !filesSince(then).length, move.why);
  for (const p of ['/project/a-test-home/', '/a-test-post/']) check(`nor can a new entry have ${p}`, /see Redirects/.test((await addressTaken(contentStore(), p, 'content/none.json')) ?? ''));
  const office = await api(superAdmin, 'POST', '/franchises', { id: 'testville', name: 'Test Office', phone: '(916) 555-0100', county: 'Test County', copyFrom: 'sacramento', _status: 'published' });
  check('nor can an office be made over one', office.status === 400 && /Redirects/.test(office.why) && !filesSince(then).length, office.why);
  await reset();
  await resetFully('client-city-pages', city!);
});

console.log(failed.length ? `\n${failed.length} of ${checks} checks FAILED:\n${failed.map((f) => `- ${f}`).join('\n')}` : `\nall ${checks} checks passed`);
process.exit(failed.length ? 1 : 0);
