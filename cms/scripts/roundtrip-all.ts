// Byte-for-byte round-trip check (no database) for every content type.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { SITES_FILE, sitesFromJson, sitesToJson } from '../src/contentTypes/sites';
import { BLOG_DIR, blogPath, CATEGORIES, CATEGORIES_FILE, categoriesOf, categoriesProblem, categoriesText, guideFilesFromEdit, POST_SITES, POSTS_FILE, postFileText, postFromFile, postFromGuide, postHtmlFile, postProblem, postSeoText, postValues, type PostValues } from '../src/contentTypes/posts';
import { cleanValues, faqSets, googleReviews, landingPages, modelPages, packagePages, VALUE_TYPES, type ValueType } from '../src/contentTypes/valueTypes';
import type { ContentStore } from '../src/cityPages/store';
import { mergeValues } from '../src/contentTypes/mergePublish';
import { PROJECTS_DIR, PROJECT_SITES, newProjectFile, newProjectProblem, projectFile, projectFileFromEdit, projectFromFile, projectProblem } from '../src/contentTypes/projects';
import { addressTaken, pathOf, slugFrom, slugProblem } from '../src/contentTypes/newEntry';
import { EVENTS_DIR, EVENT_SITES, dayEnd, eventFile, eventFileFromEdit, eventFromFile, eventProblem, newEventFile, newEventProblem } from '../src/contentTypes/events';
import { same } from '../src/cityPages/convert';
import { SEO_FILES, seoPageFromEntry, seoPagesJsonFromEdit } from '../src/contentTypes/seoPages';
import { copyFranchise, fileWithPage, fileWithSettings, pageFromFile, pagePartsFromEdit, pagePartsOfFile, settingsFromFile, settingsToFile } from '../src/contentTypes/franchises';
import { chainOf, equal, fieldsOf, followerWithOwnLists, keysOf, LIVE_PAGES_DIR, mergePlaces, outlineOf, pageText, pageWithValues, valueProblem, valuesOf, wholePage, type FamilyFile } from '../src/contentTypes/sitePages';
import { movedCity, moveProblem, OFFICES, officeOf, REGIONS_FILE } from '../src/contentTypes/cityRegions';
import { CLIENT_CITY_FILES, CLIENT_CITY_SOURCES, clientCitiesJsonFromEdit, clientCityEntries, clientCityFromEntry, clientCityValues } from '../src/contentTypes/clientCities';

const ROOT = path.resolve(process.cwd(), '..');
const read = (f: string) => fs.readFile(path.join(ROOT, f), 'utf8');

/** "Take off the website" adds one line to the file ("hidden": true), and putting the entry back gives the same file as before */
function offAndOn(raw: string, write: (raw: string, hidden: boolean) => string, hidden: (raw: string) => unknown) {
  const off = write(raw, true);
  assert.equal(off.split('\n').length, raw.split('\n').length + 1);
  assert.equal(hidden(off), true);
  assert.equal(write(off, true), off);
  assert.equal(write(off, false), raw);
}

// 1. SiteSettings
const sitesRaw = await read(SITES_FILE);
const sitesForm = sitesFromJson(sitesRaw);
const sitesOut = sitesToJson(sitesRaw, sitesForm);
assert.equal(sitesOut.text, sitesRaw, 'sites.json roundtrip mismatch');
console.log('sites.json: written back unchanged');

// 2. Blog posts: every one written back unchanged; an edit changes only its own line, part or file
{
  // as Postgres gives a JSON field back: keys in its own order
  const db = <T,>(v: T): T => JSON.parse(JSON.stringify(v, (_, x) => (x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([p], [q]) => p.length - q.length || (p < q ? -1 : 1))) : x)));
  const lines = (before: string, after: string) => { const n = after.split('\n'); return before.split('\n').filter((l, i) => l !== n[i]).length; };
  let total = 0;
  for (const site of POST_SITES) {
    const seoRaw = await read(SEO_FILES[site]);
    const seo = JSON.parse(seoRaw) as Record<string, any>;
    const names = await fs.readdir(path.join(ROOT, BLOG_DIR, site));
    for (const name of names) {
      const raw = await read(`${BLOG_DIR}/${site}/${name}`);
      const slug = name.replace(/\.json$/, '');
      const at = blogPath(site, slug);
      const p = postFromFile(site, slug, raw, seo[at]);
      const v = postValues(db(p));
      assert.equal(p.path, at);
      assert.ok(postFileText(raw, at, v, p).text === raw, `${at}: not written back unchanged`);
      if (p.kind === 'wordpress') assert.ok(!postSeoText(seoRaw, at, v).changed, `${at}: search texts not written back unchanged`);
      assert.equal(postProblem(p.kind, at, v, v), null);
      const edit = (change: Partial<PostValues>) => postFileText(raw, at, { ...v, ...change }, p).text;
      assert.equal(lines(raw, edit({ h1: 'Edited title' })), 1, `${at}: title`);
      assert.equal(lines(raw, edit({ date: 'January 2, 2027' })), 1, `${at}: date`);
      const last = v.body.length - 1;
      assert.equal(lines(raw, edit({ body: v.body.map((x, i) => (i === last ? { ...x, html: '<p>Edited</p>' } : x)) })), 1, `${at}: a part`);
      const next = JSON.parse(edit({ photo: 'https://example.com/a.webp' }));
      assert.equal(next.photo.url, 'https://example.com/a.webp');
      total++;
    }
    // the search texts of one post change only that record
    const one = names[0]!.replace(/\.json$/, '');
    const oneRaw = await read(`${BLOG_DIR}/${site}/${names[0]}`);
    const p = postFromFile(site, one, oneRaw, seo[blogPath(site, one)]);
    offAndOn(oneRaw, (raw, hidden) => postFileText(raw, blogPath(site, one), { ...postValues(p), hidden }, p).text, (raw) => postFromFile(site, one, raw, seo[blogPath(site, one)]).hidden);
    assert.equal(lines(seoRaw, postSeoText(seoRaw, blogPath(site, one), { ...postValues(p), title: 'Edited' }).text), 1);
  }
  console.log(`${total} blog posts: written back unchanged`);

  const json = await read(POSTS_FILE);
  const guides = JSON.parse(json) as Record<string, any>[];
  for (const e of guides) {
    const html = await read(postHtmlFile(e.id));
    const v = postValues(db(postFromGuide(e, html)));
    const same = guideFilesFromEdit(json, html, e.id, v);
    assert.ok(same.json === json && same.html === html && !same.changed, `${e.path}: not written back unchanged`);
    offAndOn(json, (raw, hidden) => guideFilesFromEdit(raw, html, e.id, { ...v, hidden }).json, (raw) => postFromGuide(JSON.parse(raw).find((x: any) => x.id === e.id), html).hidden);
    const again = (w: PostValues) => { const f = guideFilesFromEdit(json, html, e.id, w); return { ...f, v: postValues(postFromGuide(JSON.parse(f.json).find((x: any) => x.id === e.id), f.html)) }; };
    const edited = again({ ...v, body: v.body.map((x, i) => (i === 1 ? { ...x, html: '<p>Edited</p>' } : x)) });
    assert.equal(edited.json, json);
    assert.ok(edited.html.startsWith(html.slice(0, html.indexOf('id="section-2"'))) || v.body[1]!.id !== 'section-2');
    // a part added at the top and the last removed: the rest reads the same
    const body = [{ id: 'section-99', title: 'New & old', html: '<p>New</p>' }, ...v.body.slice(0, -1)];
    assert.deepEqual(again({ ...v, body }).v.body, body, `${e.path}: parts`);
  }
  console.log(`${guides.length} Reno guide articles: written back unchanged`);

  // a new post, and what is refused
  const v: PostValues = { h1: 'A new post', category: CATEGORIES[0]!, date: 'December 22, 2026', photo: 'https://example.com/a.webp', photoAlt: 'A house', body: [{ id: 'section-0', title: '', html: '<p>Hello</p>' }, { id: 'section-1', title: 'One', html: '<p>Text</p>' }], title: 'A new post', description: 'What this post is about, in a sentence that is long enough.', approved: true, hidden: false };
  assert.equal(postProblem('new', '/a-new-post/', null, v), null);
  const { text } = postFileText(null, '/a-new-post/', v, {});
  const back = postFromFile('main', 'a-new-post', text);
  assert.equal(back.kind, 'new');
  assert.deepEqual(postValues(back), v);
  assert.ok(!postFileText(text, '/a-new-post/', postValues(back), back).changed);
  assert.equal(JSON.parse(postFileText(text, '/a-new-post/', { ...v, hidden: true }, {}).text).hidden, true);
  const body = (x: object) => ({ body: [v.body[0]!, { ...v.body[1]!, ...x }] });
  for (const [change, at] of [
    [{ h1: '' }], [{ h1: '<b>x</b>' }], [{ category: 'Other' }], [{ date: '2026-12-22' }], [{ date: 'February 31, 2026' }], [{ photo: '' }], [{ photo: '/api/media/a.png' }], [{ description: 'Short' }], [{ body: [] }],
    [body({ title: '' })], [body({ html: '' })], [body({ html: '<p onclick="x">a</p>' })], [body({ html: '<iframe src="x"></iframe>' })], [body({ id: 'section-0' })], [body({ html: '<p>We are licensed in Nevada.</p>' }), '/reno/a/'],
  ] as [Partial<PostValues>, string?][]) assert.ok(postProblem('new', at ?? '/a/', null, { ...v, ...change }), `not refused: ${JSON.stringify(change)}`);
  assert.equal(postProblem('wordpress', '/a/', v, { ...v, hidden: true }), null);
  assert.equal(slugFrom('What’s New: ADU Rules & Costs (2027)?'), 'whats-new-adu-rules-and-costs-2027');
  console.log('a new post is written and read back; bad values are refused');

  // the categories: written back unchanged, and the six of the beginning are the ones the posts have
  const file = await read(CATEGORIES_FILE);
  const names = categoriesOf(file);
  assert.equal(categoriesText(names), file);
  assert.equal(categoriesProblem(names, names), null);
  assert.equal(categoriesProblem([...names, 'Tiny Homes'], names), null);
  assert.equal(postProblem('new', '/a/', null, { ...v, category: 'Tiny Homes' }), 'Pick a category.');
  assert.equal(postProblem('new', '/a/', null, { ...v, category: 'Tiny Homes' }, [...names, 'Tiny Homes']), null);
  for (const bad of ['', '!!!', 'cost and financing'.replace('and', '&').toUpperCase(), 'Cost - Financing', 'All', 'featured', '<b>Homes</b>', '{homes}', 'Homes &amp; Yards', 'Licensed in Nevada', 'x'.repeat(41)])
    assert.ok(categoriesProblem([...names, bad], names), `category not refused: ${bad}`);
  console.log(`${names.length} blog categories: written back unchanged; bad names are refused`);
}

// 3. Projects (main + reno)
let projCount = 0;
for (const site of PROJECT_SITES) {
  for (const name of await fs.readdir(path.join(ROOT, PROJECTS_DIR, site))) {
    const file = `${PROJECTS_DIR}/${site}/${name}`;
    const raw = await read(file);
    const form = projectFromFile(site, file, raw);
    assert.equal(projectFileFromEdit(raw, form).text, raw, `project roundtrip mismatch on ${file}`);
    const edited = projectFileFromEdit(raw, { ...form, location: 'Somewhere' }).text.split('\n');
    assert.equal(raw.split('\n').filter((l, i) => l !== edited[i]).length, 1, `project edit touches more than one line in ${file}`);
    offAndOn(raw, (x, hidden) => projectFileFromEdit(x, { ...form, hidden }).text, (x) => projectFromFile(site, file, x).hidden);
    projCount++;
  }
}
console.log(`${projCount} projects: written back unchanged`);

// 4. Events (main + reno)
let evCount = 0;
for (const site of EVENT_SITES) {
  for (const name of await fs.readdir(path.join(ROOT, EVENTS_DIR, site))) {
    const file = `${EVENTS_DIR}/${site}/${name}`;
    const raw = await read(file);
    const form = eventFromFile(site, file, raw);
    assert.equal(eventFileFromEdit(raw, form).text, raw, `event roundtrip mismatch on ${file}`);
    // an edit changes only its own line
    const edited = eventFileFromEdit(raw, { ...form, startTime: '9:15 am' }).text.split('\n');
    assert.equal(raw.split('\n').filter((l, i) => l !== edited[i]).length, 1, `event edit touches more than one line in ${file}`);
    offAndOn(raw, (x, hidden) => eventFileFromEdit(x, { ...form, hidden }).text, (x) => eventFromFile(site, file, x).hidden);
    evCount++;
  }
}
console.log(`${evCount} events: written back unchanged`);

// 4b. A project and an event made in the CMS ("Create new"): their file, read back and written again, stays the same;
// bad addresses and values are refused
{
  const now = '2026-12-22T00:00:00.000Z';
  const photo = { url: 'https://example.com/a.jpg', alt: 'ADU' };
  const project = {
    title: 'Oak ADU, 612 sq. ft.', location: 'Davis, CA', area: '612', bedrooms: '1', bathrooms: '1.5', descriptionHtml: 'A bright one bedroom ADU with a full kitchen & a covered porch.',
    featuredPhotos: Array(5).fill(photo), gallery: [photo],
  };
  const event = { title: 'Open House', date: 'January 23, 2027', startTime: '11:00 am', locationName: 'Oak Park', heroImageUrl: photo.url, introHtml: 'Come and see a finished ADU & meet the team.\n\nCoffee is free.' };
  for (const site of ['main', 'reno'] as const) {
    const pFile = projectFile(site, 'oak-adu');
    const p = newProjectFile(site, 'oak-adu', project, now);
    const e = newEventFile(site, 'open-house', event, now);
    assert.equal(newProjectProblem(JSON.parse(p)), null);
    assert.equal(newEventProblem(JSON.parse(e)), null);
    const pForm = projectFromFile(site, pFile, p);
    const eForm = eventFromFile(site, eventFile(site, 'open-house'), e);
    assert.equal(projectFileFromEdit(p, pForm).text, p, `new ${site} project roundtrip mismatch`);
    assert.equal(eventFileFromEdit(e, eForm).text, e, `new ${site} event roundtrip mismatch`);
    const p2 = projectFileFromEdit(p, { ...pForm, location: 'Woodland, CA' }).text;
    assert.equal(JSON.parse(p2).location, 'Woodland, CA');
    assert.equal(projectProblem(p, p2), null);
    const e2 = eventFileFromEdit(e, { ...eForm, startTime: '9:15 am' }).text;
    assert.equal(JSON.parse(e2).startTime, '9:15 am');
    assert.equal(eventProblem(e, e2), null);
  }
  const badProject = (edit: Record<string, any>, site = 'main') => newProjectProblem(JSON.parse(newProjectFile(site, 'x', { ...project, ...edit }, now)));
  for (const edit of [{ title: '' }, { area: '612 sq ft' }, { bedrooms: 'two' }, { featuredPhotos: [photo] }, { gallery: [] }, { gallery: [{ url: 'a.jpg' }] }, { videoUrl: 'https://vimeo.com/1' }]) assert(badProject(edit), `not refused: ${JSON.stringify(edit)}`);
  assert(badProject({ highlightsHtml: 'Our Nevada contractor license #12345' }, 'reno'), 'a Nevada licence is refused');
  const badEvent = (edit: Record<string, any>) => newEventProblem(JSON.parse(newEventFile('main', 'x', { ...event, ...edit }, now)));
  for (const edit of [{ date: '' }, { date: 'February 30, 2027' }, { startTime: '25:00' }, { introHtml: '<p>Hi <b>there</p>' }, { heroImageUrl: '' }]) assert(badEvent(edit), `not refused: ${JSON.stringify(edit)}`);
  assert.equal(dayEnd('January 23, 2027')?.toISOString(), '2027-01-24T07:59:59.000Z');

  assert.equal(slugFrom('L-Shaped ADU, 640 sq. ft.'), 'l-shaped-adu-640-sq-ft');
  for (const slug of ['', 'Oak Park', 'oak--park', '-oak', 'oak/park', 'page']) assert(slugProblem(slug), `not refused: ${slug}`);
  let redirects = await read('redirects.mjs');
  const store = {
    read: async (path: string) => {
      const text = path === 'redirects.mjs' ? redirects : await read(path).catch(() => null);
      return text === null ? null : { path, text, sha: '' };
    },
  } as ContentStore;
  const taken = (site: string, slug: string) => addressTaken(store, pathOf('project', site, slug), projectFile(site, slug));
  assert(await taken('main', '393-sqft-adu'));
  assert(await taken('reno', '393-sqft-adu'));
  assert.equal(await taken('main', 'an-address-nobody-uses'), null);
  redirects += "\n  ...both('/project/an-old-address/', '/project/393-sqft-adu/', true),";
  for (const site of ['main', 'reno']) assert(await taken(site, 'an-old-address'), 'an old address is refused');
}
console.log('new project and event: written, read back and written again unchanged; bad ones refused');

// 5. City ad pages, models, packages, shared questions, reviews (src/contentTypes/valueTypes.ts)
{
  const store = { read: async (f: string) => ({ text: await read(f) }), list: async (d: string) => (await fs.readdir(path.join(ROOT, d))).sort().map((f) => `${d}/${f}`) } as unknown as ContentStore;
  for (const type of VALUE_TYPES) {
    const entries = await type.entries(store);
    let edits = 0;
    for (const e of entries) {
      const texts = await Promise.all(type.files(e).map(read));
      const was = type.read(texts, e)!;
      const where = `${type.slug} ${e.key}`;
      // as the database hands it back: other key order, row ids, null for an empty field
      const stored = (v: any): any => (Array.isArray(v) ? v.map((x, i) => ({ id: `r${i}`, ...stored(x) })) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).reverse().map(([k, x]) => [k, stored(x)])) : v === '' ? null : v);
      assert.deepEqual(cleanValues(type, stored(was)), was, `${where}: values after the database`);
      assert.deepEqual(type.write(texts, e, cleanValues(type, stored(was))), texts, `${where}: not written back unchanged`);
      assert.equal(type.problem(was, e, was), null, `${where}: refused as it is`);
      // each value changed alone comes back, and nothing else differs
      for (const k of Object.keys(type.labels)) {
        const v = was[k];
        const fact: Record<string, unknown> = { area: '900 sq', bedrooms: '5 Bedroom', bathrooms: '3 Bathroom', closets: '7 Closet', designerUrl: 'https://contradovip.com/x/' };
        const last = Array.isArray(v) ? v.at(-1) : null;
        const next = fact[k] ?? (typeof v === 'number' ? v - 1 : last ? [...v.slice(0, -1), { ...last, [last.answer ? 'answer' : last.title ? 'title' : 'name']: last.answer ? '<p>New <strong>answer</strong></p>' : 'New name' }] : /^https:/.test(v) ? 'https://example.com/new.webp' : 'New text');
        const edit = { ...was, [k]: next };
        assert.equal(type.problem(edit, e, was), null, `${where} ${k}`);
        const out = type.write(texts, e, edit);
        assert.deepEqual(type.read(out, e), edit, `${where} ${k}: not read back, or another value changed`);
        // the other entries of a shared file stay as they were
        for (const o of entries) if (o !== e && !o.base && type.files(o)[0] === type.files(e)[0]) assert.deepEqual(type.read(out, o), type.read(texts, o), `${where} ${k} changed ${o.key}`);
        edits++;
      }
    }
    console.log(`${entries.length} ${type.slug}: written back unchanged; ${edits} single edits, each only itself`);
  }
  // refused
  const no = async (type: ValueType, key: string, change: (v: any) => object) => {
    const e = (await type.entries(store)).find((x) => x.key === key)!;
    const was = type.read(await Promise.all(type.files(e).map(read)), e)!;
    assert.ok(type.problem({ ...was, ...change(structuredClone(was)) }, e, was), `not refused: ${type.slug} ${key} ${JSON.stringify(change(was)).slice(0, 80)}`);
  };
  await no(landingPages, '/stockton/', (v) => ({ areas: v.areas.slice(1) }));
  await no(landingPages, '/stockton/', () => ({ city: '' }));
  await no(landingPages, '/stockton/', () => ({ mapUrl: '/api/media/a.png' }));
  await no(modelPages, 'main:model-a1', () => ({ area: 'big' }));
  await no(modelPages, 'main:model-a1', () => ({ styles: [] }));
  await no(modelPages, 'main:model-a1', () => ({ introHtml: '<p>open' }));
  await no(modelPages, 'main:model-a1', () => ({ introHtml: '<script>1</script>' }));
  await no(modelPages, 'reno:model-a1', () => ({ introHtml: 'We are licensed in Nevada' }));
  await no(modelPages, 'main:model-a1', () => ({ designerUrl: 'https://example.com/' }));
  await no(packagePages, '1', (v) => ({ finishes: v.finishes.slice(1) }));
  await no(packagePages, '1', () => ({ renoOverview: 'Our Nevada license covers it' }));
  await no(faqSets, 'common', (v) => ({ questions: v.questions.slice(1) }));
  await no(faqSets, 'packages', (v) => ({ questions: [{ ...v.questions[0], question: 'Other?' }, ...v.questions.slice(1)] }));
  await no(faqSets, 'reno', (v) => ({ questions: [{ ...v.questions[0], answer: '<p>IMKAT is licensed in Nevada.</p>' }, ...v.questions.slice(1)] }));
  await no(googleReviews, 'google', () => ({ rating: 6 }));
  await no(googleReviews, 'google', (v) => ({ reviews: v.reviews.slice(0, 4) }));
  // a set that builds on another keeps its own answer when the question is reworded
  const [base, own] = [JSON.parse(await read('content/faq/common.json')), JSON.parse(await read('content/faq/packages.json'))];
  for (const id of Object.keys(own.answers)) assert.ok(base.questions.some((q: any) => q.id === id), `packages.json: no question ${id}`);
}

// 7. SeoPages (content/wp/pages*.json)
let seoCount = 0;
for (const site of ['main', 'reno'] as const) {
  const raw = await read(SEO_FILES[site]);
  const obj = JSON.parse(raw) as Record<string, any>;
  for (const [pathKey, entry] of Object.entries(obj)) {
    const f = seoPageFromEntry(site, pathKey, entry);
    const out = seoPagesJsonFromEdit(raw, pathKey, f);
    assert.equal(out.text, raw, `seo roundtrip mismatch on ${site}:${pathKey}`);
    seoCount++;
  }
}
console.log(`${seoCount} SEO pages: written back unchanged`);

// 8. A publish never overwrites a value that changed on the site (SEO Pages, Posts, Models)
const L = { title: 'Title', description: 'Description' };
const loaded = { title: 'Old', description: 'D' };
assert.deepEqual(mergeValues(L, loaded, { title: 'Old', description: 'Mine' }, { title: 'Newer', description: 'D' }), { values: { title: 'Newer', description: 'Mine' }, clash: [] });
assert.deepEqual(mergeValues(L, loaded, { title: 'Mine', description: 'D' }, { title: 'Newer', description: 'D' }).clash, ['title']);
assert.deepEqual(mergeValues(L, loaded, { title: '', description: 'D' }, loaded).values.title, '');
console.log('a newer value on the site is kept, or the publish is refused');

// 9. The client's city pages: every city written back unchanged; an edit changes only its own line
let clientCount = 0;
for (const source of CLIENT_CITY_SOURCES) {
  const raw = await read(CLIENT_CITY_FILES[source]);
  for (const [pathKey, entry] of clientCityEntries(source, raw)) {
    // as Payload gives it back: array rows carry an id
    const rec = clientCityFromEntry(source, pathKey, entry);
    for (const k of ['options', 'stats', 'hero_checks', 'nearby']) if (Array.isArray(rec[k])) rec[k] = rec[k].map((r: any, i: number) => ({ id: `row${i}`, ...r }));
    const values = clientCityValues(rec);
    assert.equal(clientCitiesJsonFromEdit(source, raw, pathKey, values).text, raw, `client city roundtrip mismatch on ${source}:${pathKey}`);
    const edited = clientCitiesJsonFromEdit(source, raw, pathKey, { ...values, h_hero: 'Edited heading' }).text.split('\n');
    assert.equal(raw.split('\n').filter((l, i) => l !== edited[i]).length, 1, `client city edit touches more than one line on ${source}:${pathKey}`);
    clientCount++;
  }
}
console.log(`${clientCount} client city pages: written back unchanged`);

// 9b. Their offices: every city has one; each allowed move changes only that city's entry, and moving back keeps only the
// address it left
{
  const raw = await read(REGIONS_FILE);
  const cities = JSON.parse(raw).cities as Record<string, { office: string; slug: string; before?: string[] }>;
  assert.equal(`${JSON.stringify(JSON.parse(raw), null, 1)}\n`, raw, `${REGIONS_FILE} is not written back unchanged`);
  for (const source of CLIENT_CITY_SOURCES) for (const [pathKey] of clientCityEntries(source, await read(CLIENT_CITY_FILES[source]))) assert.ok(officeOf(raw, pathKey), `${pathKey} has no office in ${REGIONS_FILE}`);
  let moves = 0;
  for (const [pathKey, city] of Object.entries(cities)) {
    assert.equal(movedCity(raw, pathKey, city.office), raw);
    for (const { value: to } of OFFICES) {
      if (to === city.office) continue;
      if (to === 'reno' || city.office === 'reno') {
        assert.ok(moveProblem(raw, pathKey, to), `${pathKey} may move to ${to}`);
        continue;
      }
      if (moveProblem(raw, pathKey, to)) continue;
      const moved = movedCity(raw, pathKey, to);
      const left = `/${city.office}/cities/${city.slug}/`;
      const next = { ...city, office: to, before: [...(city.before ?? []).filter((p) => p !== `/${to}/cities/${city.slug}/`), left] };
      assert.equal(moved, `${JSON.stringify({ ...JSON.parse(raw), cities: { ...cities, [pathKey]: next } }, null, 1)}\n`, `${pathKey} to ${to}`);
      const back = JSON.parse(movedCity(moved, pathKey, city.office)).cities[pathKey];
      assert.ok(back.office === city.office && !back.before.includes(left) && back.before.includes(`/${to}/cities/${city.slug}/`), `${pathKey} to ${to} and back`);
      moves++;
    }
  }
  assert.ok(moves > 0);
  console.log(`${Object.keys(cities).length} city offices: written back unchanged; ${moves} moves, each only its own city, and back`);
}

// 9. Franchises: the office files read into the CMS and written back give the same files; a copy has its own addresses
{
  const dir = (await fs.readdir(path.join(ROOT, 'content/franchises')).catch(() => [] as string[])).length ? 'content/franchises' : 'content/local';
  const files = (await fs.readdir(path.join(ROOT, dir))).filter((f) => f.endsWith('.json'));
  let pages = 0;
  for (const f of files) {
    const raw = await read(`${dir}/${f}`);
    const data = JSON.parse(raw);
    const id = f.replace(/\.json$/, '');
    assert.equal(fileWithSettings(raw, settingsToFile(settingsFromFile(data))).changed, false, `${f} settings`);
    for (const [p, page] of Object.entries(data.pages as Record<string, any>)) {
      const edit = pageFromFile(id, p, page);
      assert.ok(same(pagePartsFromEdit(edit), pagePartsOfFile(page)), `${p} parts`);
      assert.equal(fileWithPage(raw, p, pagePartsFromEdit(edit)).changed, false, `${p} written back`);
      pages++;
    }
    const copy = copyFranchise(data, { id: 'test-town', name: 'Test Town', phone: '(555) 010-2030', county: 'Test', areaServed: ['Test Town, CA'], address: null, directions: '' });
    const out = JSON.stringify(copy);
    assert.ok(Object.keys(copy.pages).every((p) => p.startsWith('/test-town/')), `${f} copy addresses`);
    assert.ok(!out.includes(`/${id}/`) && !out.includes(data.phone), `${f} copy keeps /${id}/ or its phone`);
  }
  console.log(`${files.length} franchises, ${pages} franchise pages: written back unchanged; copies get their own addresses and phone`);
}

// 10. Website pages (content/live-pages/): written back unchanged; an edit of every text, link and photo lands in its own
// place and nowhere else; undone, the page is the same again; questions can be added, moved and removed
{
  let pages = 0;
  let places = 0;
  const at = (page: any, place: string) => keysOf(place).reduce((v, k) => v?.[k], page.sections);
  const photoOnly = /"(src|alt|srcset|sizes|width|height)":/;
  for (const dir of (await fs.readdir(path.join(ROOT, LIVE_PAGES_DIR))).filter((f) => !f.includes('.'))) {
    const family: FamilyFile[] = [];
    for (const f of await fs.readdir(path.join(ROOT, LIVE_PAGES_DIR, dir))) {
      const raw = await read(`${LIVE_PAGES_DIR}/${dir}/${f}`);
      family.push({ file: f, sha: '', text: raw, page: JSON.parse(raw) });
      assert.ok(pageText(JSON.parse(raw), raw) === raw, `${f}: not written back unchanged`);
    }
    for (const { page: own, text } of family) {
      const chain = chainOf(family, own.path).map((f) => f.page);
      const outline = outlineOf(chain);
      const values = valuesOf(outline);
      const fields = fieldsOf(outline);
      assert.ok(fields.length, `${own.path}: nothing to edit`);
      const back = pageWithValues(chain, JSON.parse(JSON.stringify(values)));
      assert.equal(back.changed.length, 0, `${own.path} changed without an edit`);
      assert.ok(pageText(back.page, text) === text, `${own.path}: not written back unchanged`);
      // one edited text of the page's own changes one line of its file
      const one = fields.find((f) => f.kind === 'text' && f.own && !f.also);
      if (one) {
        const lines = pageText(pageWithValues(chain, { [one.at]: 'One edited text' }).page, text).split('\n');
        assert.equal(text.split('\n').filter((l, i) => l !== lines[i]).length, 1, `${own.path} ${one.at}: more than one line changed`);
      }

      // every text, link and photo at once
      const edit: Record<string, any> = {};
      fields.forEach((f, i) => {
        if (f.kind === 'text') edit[f.at] = `Edited text number ${i}`;
        else if (f.kind === 'rich') edit[f.at] = `<p>Edited <strong>text</strong> number ${i}</p>`;
        else if (f.kind === 'link') edit[f.at] = `/edited-${i}/`;
        else if (f.kind === 'photo') edit[f.at] = { src: `https://example.com/${i}.webp`, alt: `Photo ${i}` };
        else edit[f.at] = f.now;
        assert.equal(valueProblem(f, edit[f.at], own.path), null, `${own.path} ${f.at}`);
      });
      const next = pageWithValues(chain, edit).page;
      const before = wholePage(chain);
      const after = wholePage([next, ...chain.slice(1)]);
      for (const f of fields)
        for (const place of [f.at, ...(f.also ?? [])]) {
          const v = at(after, place);
          if (f.kind === 'photo') assert.ok(v.src === edit[f.at].src && v.alt === edit[f.at].alt && v.srcset === undefined && v.width === undefined, `${own.path} ${place}`);
          else assert.deepEqual(v, edit[f.at], `${own.path} ${place}`);
          places++;
        }
      // with the edited places put back by hand, nothing else differs
      for (const f of fields) for (const place of [f.at, ...(f.also ?? [])]) {
        const keys = keysOf(place);
        const last = keys.pop()!;
        keys.reduce((v, k) => v[k], after.sections)[last] = at(before, place);
      }
      assert.ok(equal(after, before), `${own.path}: an edit changed another place`);
      // undone through the CMS: the texts are the page's again (a photo's smaller copies are not)
      const undone = wholePage([pageWithValues([next, ...chain.slice(1)], { ...values }).page, ...chain.slice(1)]);
      const strip = (v: unknown) => JSON.stringify(v, (k, x) => (/^(srcset|sizes|width|height)$/.test(k) ? undefined : x));
      assert.ok(equal(JSON.parse(strip(undone)), JSON.parse(strip(before))), `${own.path}: not the same after an undo`);

      // questions: one added at the top, the last one removed
      const faq = fields.find((f) => f.kind === 'questions');
      if (faq) {
        const list = [{ question: 'A new question?', answerHtml: '<p>Its answer.</p>' }, ...(faq.now as any[]).slice(0, -1)];
        const withNew = pageWithValues(chain, { [faq.at]: list }).page;
        assert.deepEqual(at(wholePage([withNew, ...chain.slice(1)]), faq.at), list, `${own.path} questions`);
        assert.equal(withNew.faqEdited, true);
        // the pages that follow it keep their own answers with their own questions
        for (const f of family.filter((x) => x.page.like === own.path)) {
          const theirs = followerWithOwnLists(f.page, wholePage(chain), wholePage([withNew, ...chain.slice(1)]));
          if (theirs) assert.deepEqual(at(wholePage([theirs, withNew, ...chain.slice(1)]), faq.at), at(wholePage([f.page, ...chain]), faq.at), `${f.page.path} lost its own questions`);
        }
      }
      pages++;
    }
  }
  // refused: gaps, code, broken links, a Nevada licence on Reno pages
  const f = (kind: any, now: any) => ({ at: '/x', kind, label: 'x', now, own: true });
  for (const [field, v, page] of [
    [f('text', 'Hi'), '', '/'], [f('text', 'Hi'), 'a <b>c', '/'], [f('rich', '<p>a</p>'), '<p>a</p><script>1</script>', '/'], [f('rich', '<p>a</p>'), '<p onclick="x">a</p>', '/'],
    [f('rich', '<p>a</p>'), '<a href="javascript:x">a</a>', '/'], [f('link', '/a/'), 'javascript:alert(1)', '/'], [f('link', '/a/'), '//evil.com', '/'], [f('photo', { src: '/wp/a.png', alt: '' }), { src: '/api/media/a.png', alt: '' }, '/'],
    [f('text', 'Hi'), 'We are licensed in Nevada', '/reno/'], [f('questions', []), [{ question: 'A?', answerHtml: 'b' }, { question: 'A?', answerHtml: 'c' }], '/'],
  ] as const) assert.ok(valueProblem(field, v, page), `not refused: ${JSON.stringify(v)}`);
  assert.deepEqual(mergePlaces({ a: '1', b: '1', c: '1' }, { a: '1', b: '2', c: '2' }, { a: '9', b: '1', c: '9' }), { values: { a: '9', b: '2' }, clash: ['c'], gone: [] });
  console.log(`${pages} website pages: written back unchanged; ${places} places edited, each only itself`);
}
