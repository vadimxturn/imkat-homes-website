// Byte-for-byte round-trip check (no database) for SiteSettings, Posts, Projects, Events, and Models.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { SITES_FILE, sitesFromJson, sitesToJson } from '../src/contentTypes/sites';
import { POSTS_FILE, postFromEntry, postHtmlFile, postsJsonFromEdit } from '../src/contentTypes/posts';
import { MODEL_STYLES_FILE, modelStyleFromEntry, modelStylesJsonFromEdit } from '../src/contentTypes/cmsLists';
import { mergeValues } from '../src/contentTypes/mergePublish';
import { PROJECTS_DIR, PROJECT_SITES, projectFileFromEdit, projectFromFile } from '../src/contentTypes/projects';
import { EVENTS_DIR, EVENT_SITES, eventFileFromEdit, eventFromFile } from '../src/contentTypes/events';
import { same } from '../src/cityPages/convert';
import { LAYOUTS, editToLayout, layoutToEdit, stringify, type LayoutFile } from '../src/cityPages/convert';
import { layoutFile } from '../src/globals/CityLayouts';
import { SEO_FILES, seoPageFromEntry, seoPagesJsonFromEdit } from '../src/contentTypes/seoPages';
import { copyFranchise, fileWithPage, fileWithSettings, pageFromFile, pagePartsFromEdit, pagePartsOfFile, settingsFromFile, settingsToFile } from '../src/contentTypes/franchises';
import { CLIENT_CITY_FILES, CLIENT_CITY_SOURCES, clientCitiesJsonFromEdit, clientCityEntries, clientCityFromEntry, clientCityValues } from '../src/contentTypes/clientCities';

const ROOT = path.resolve(process.cwd(), '..');
const read = (f: string) => fs.readFile(path.join(ROOT, f), 'utf8');

// 1. SiteSettings
const sitesRaw = await read(SITES_FILE);
const sitesForm = sitesFromJson(sitesRaw);
const sitesOut = sitesToJson(sitesRaw, sitesForm);
assert.equal(sitesOut.text, sitesRaw, 'sites.json roundtrip mismatch');
console.log('sites.json: written back unchanged');

// 2. Posts (20 Reno guides)
const postsRaw = await read(POSTS_FILE);
const postsArr = JSON.parse(postsRaw) as Array<Record<string, any>>;
for (const entry of postsArr) {
  const html = await read(postHtmlFile(entry.id));
  const form = postFromEntry(entry, html);
  const out = postsJsonFromEdit(postsRaw, entry.id, form);
  assert.equal(out.text, postsRaw, `posts roundtrip mismatch on ${entry.id}`);
}
console.log(`${postsArr.length} posts: written back unchanged`);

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
    evCount++;
  }
}
console.log(`${evCount} events: written back unchanged`);

// 5. Models (model-styles.json)
const modRaw = await read(MODEL_STYLES_FILE);
const modObj = JSON.parse(modRaw) as Record<string, any>;
let modCount = 0;
for (const [slug, val] of Object.entries(modObj)) {
  if (slug.startsWith('_')) continue;
  const f = modelStyleFromEntry(slug, val);
  const out = modelStylesJsonFromEdit(modRaw, f.slug, f.mode as 'keep' | 'swap', f.styles);
  assert.equal(out.text, modRaw, `model roundtrip mismatch on ${slug}`);
  modCount++;
}
console.log(`${modCount} model style rules: written back unchanged`);

// 6. CityLayouts (3 layouts)
for (const id of LAYOUTS) {
  const raw = await read(layoutFile(id));
  const parsed = JSON.parse(raw) as LayoutFile;
  const edit = layoutToEdit(id, parsed);
  const { layout: next, changed } = editToLayout(id, parsed, edit);
  assert.equal(changed.length, 0, `layout ${id} had unexpected changes`);
  assert.equal(stringify(next), raw, `layout ${id} roundtrip mismatch`);
}
console.log(`${LAYOUTS.length} city layouts: written back unchanged`);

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
