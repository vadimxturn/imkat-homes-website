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
import { chainOf, equal, fieldsOf, followerWithOwnLists, keysOf, LIVE_PAGES_DIR, mergePlaces, outlineOf, pageText, pageWithValues, valueProblem, valuesOf, wholePage, type FamilyFile } from '../src/contentTypes/sitePages';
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
