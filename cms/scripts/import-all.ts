// Loads SiteSettings, Posts, Projects, Events, SeoPages, the client's city pages, the models, packages, ad pages, questions and reviews from content/ into Postgres. An entry with
// an unpublished draft is left alone and listed, unless `force`.
// Run: npm run import:all [-- events seo-pages] [-- force]   (payload run drops --flags, so it is a plain word)
import { getPayload } from 'payload';
import config from '@payload-config';
import { contentStore } from '../src/cityPages/store';
import { SITES_FILE, sitesFromJson } from '../src/contentTypes/sites';
import { MENU_FILES, menuValues } from '../src/contentTypes/menus';
import { REDIRECTS_FILE, redirectsOf } from '../src/contentTypes/redirects';
import { BLOG_DIR, blogPath, CATEGORIES_FILE, categoriesOf, isoDay, POST_SITES, POSTS_FILE, postFromFile, postFromGuide, postHtmlFile } from '../src/contentTypes/posts';
import { EVENTS_DIR, EVENT_SITES, eventFromFile } from '../src/contentTypes/events';
import { PROJECTS_DIR, PROJECT_SITES, projectFromFile } from '../src/contentTypes/projects';
import { VALUE_TYPES } from '../src/contentTypes/valueTypes';
import { SEO_FILES, seoPageFromEntry } from '../src/contentTypes/seoPages';
import { franchiseIds, readFranchiseFile } from '../src/collections/Franchises';
import { OWN_PAGES, pageFromFile, settingsFromFile } from '../src/contentTypes/franchises';
import { LIVE_PAGES_DIR, sitePageFromFamily, type FamilyFile } from '../src/contentTypes/sitePages';
import { siteOfPath } from '../src/access/sites';
import { officeOf, REGIONS_FILE } from '../src/contentTypes/cityRegions';
import { CLIENT_CITY_FILES, CLIENT_CITY_SOURCES, clientCityEntries, clientCityFromEntry } from '../src/contentTypes/clientCities';

const payload = await getPayload({ config });
const store = contentStore();
const ctx = { importing: true };
const force = process.argv.includes('force');
const PARTS = ['site-settings', 'blog-categories', 'menus', 'redirects', 'posts', 'projects', 'events', 'seo-pages', 'client-cities', 'franchises', 'site-pages', ...VALUE_TYPES.map((t) => t.slug)];
const asked = process.argv.slice(2).filter((a) => a !== 'force');
const unknown = asked.filter((a) => !PARTS.includes(a));
if (unknown.length) {
  console.error(`unknown part: ${unknown.join(', ')}. Parts: ${PARTS.join(', ')}`);
  process.exit(1);
}
const want = (part: string) => !asked.length || asked.includes(part);
const kept: string[] = [];
payload.logger.info(`importing from ${store.name} into ${new URL(process.env.DATABASE_URL!).hostname}`);

type Entries = 'posts' | 'projects' | 'events' | 'seo-pages' | 'client-city-pages' | 'franchise-pages' | 'site-pages' | (typeof VALUE_TYPES)[number]['slug'];
async function save(collection: Entries, field: 'slug' | 'key' | 'path', data: Record<string, any>) {
  const { docs } = await payload.find({ collection, where: { [field]: { equals: data[field] } }, limit: 1, depth: 0, draft: true });
  const doc = docs[0];
  if (!doc) await payload.create({ collection, data: data as any, context: ctx });
  else if (doc._status === 'draft' && !force) kept.push(`${collection} ${data[field]}`);
  else await payload.update({ collection, id: doc.id, data: data as any, context: ctx });
}
async function saveGlobal(slug: 'site-settings' | 'blog-categories' | 'menu-main' | 'menu-reno' | 'redirects', data: Record<string, any>) {
  const doc = await payload.findGlobal({ slug, depth: 0, draft: true });
  // a global that was never saved has no date
  if (doc.updatedAt && '_status' in doc && doc._status === 'draft' && !force) kept.push(slug);
  else await payload.updateGlobal({ slug, data: data as any, context: ctx });
}

// 1. SiteSettings global
if (want('site-settings')) {
  const sitesFile = await store.read(SITES_FILE);
  if (sitesFile) {
    const fields = sitesFromJson(sitesFile.text);
    await saveGlobal('site-settings', { fileSha: sitesFile.sha, source: sitesFile.text, main: fields.main, reno: fields.reno, _status: 'published' });
    payload.logger.info('read site-settings');
  }
}

// the names a blog post can have
if (want('blog-categories')) {
  const names = categoriesOf((await store.read(CATEGORIES_FILE))?.text);
  await saveGlobal('blog-categories', { categories: names.map((name) => ({ name })) });
  payload.logger.info(`read ${names.length} blog categories`);
}

// the menus with the footers, and the redirects made here
if (want('menus')) {
  for (const site of ['main', 'reno'] as const) {
    const f = (await store.read(MENU_FILES[site]))!;
    await saveGlobal(`menu-${site}`, { fileSha: f.sha, source: f.text, values: menuValues(f.text), _status: 'published' });
  }
  payload.logger.info('read the menus of 2 sites');
}
if (want('redirects')) {
  const f = (await store.read(REDIRECTS_FILE))!;
  await saveGlobal('redirects', { fileSha: f.sha, source: f.text, list: redirectsOf(f.text), _status: 'published' });
  payload.logger.info(`read ${redirectsOf(f.text).length} redirects`);
}

// 2. Posts: the posts copied from live and the ones made here (content/blog-posts/), then the Reno guide articles
if (want('posts')) {
  let total = 0;
  for (const site of POST_SITES) {
    const seo = JSON.parse((await store.read(SEO_FILES[site]))!.text) as Record<string, any>;
    const files = (await store.list(`${BLOG_DIR}/${site}`)).filter((f) => f.endsWith('.json'));
    for (const file of files) {
      const slug = file.split('/').pop()!.replace(/\.json$/, '');
      const f = (await store.read(file))!;
      const p = postFromFile(site, slug, f.text, seo[blogPath(site, slug)]);
      await save('posts', 'path', { ...p, isoDate: isoDay(p.date), fileSha: f.sha, _status: 'published' as const });
      total++;
    }
  }
  payload.logger.info(`read ${total} blog posts`);
  const postsFile = await store.read(POSTS_FILE);
  if (postsFile) {
    const entries = JSON.parse(postsFile.text) as Array<Record<string, any>>;
    for (const entry of entries) {
      const htmlFile = await store.read(postHtmlFile(entry.id));
      if (!htmlFile) throw new Error(`Missing ${postHtmlFile(entry.id)}`);
      await save('posts', 'path', { ...postFromGuide(entry, htmlFile.text), isoDate: entry.isoDate, fileSha: postsFile.sha, _status: 'published' as const });
    }
    payload.logger.info(`read ${entries.length} Reno guide articles`);
  }
}

// 3. Projects
if (want('projects')) {
  let projTotal = 0;
  for (const site of PROJECT_SITES) {
    for (const file of (await store.list(`${PROJECTS_DIR}/${site}`)).filter((f) => f.endsWith('.json'))) {
      const f = (await store.read(file))!;
      await save('projects', 'key', { ...projectFromFile(site, file, f.text), fileSha: f.sha, _status: 'published' as const });
      projTotal++;
    }
  }
  payload.logger.info(`read ${projTotal} projects`);
}

// 4. Events
if (want('events')) {
  let evTotal = 0;
  for (const site of EVENT_SITES) {
    for (const file of (await store.list(`${EVENTS_DIR}/${site}`)).filter((f) => f.endsWith('.json'))) {
      const f = (await store.read(file))!;
      await save('events', 'key', { ...eventFromFile(site, file, f.text), fileSha: f.sha, _status: 'published' as const });
      evTotal++;
    }
  }
  payload.logger.info(`read ${evTotal} events`);
}

// 7. SeoPages (content/wp/pages*.json)
if (want('seo-pages')) {
  let seoTotal = 0;
  for (const site of ['main', 'reno'] as const) {
    const file = await store.read(SEO_FILES[site]);
    if (!file) continue;
    const obj = JSON.parse(file.text) as Record<string, any>;
    for (const [pathKey, entry] of Object.entries(obj)) {
      const f = seoPageFromEntry(site, pathKey, entry);
      const data = { ...f, fileSha: file.sha, _status: 'published' as const };
      await save('seo-pages', 'key', data);
      seoTotal++;
    }
  }
  payload.logger.info(`read ${seoTotal} SEO pages`);
}

// 8. The client's city pages (content/cities/cities.json, content/extra/cities.json, content/extra/reno-cities.json) and
// the office that serves each (content/city-regions.json)
if (want('client-cities')) {
  let cityTotal = 0;
  const regions = await store.read(REGIONS_FILE);
  for (const source of CLIENT_CITY_SOURCES) {
    const file = await store.read(CLIENT_CITY_FILES[source]);
    if (!file) continue;
    for (const [pathKey, entry] of clientCityEntries(source, file.text)) {
      await save('client-city-pages', 'key', { ...clientCityFromEntry(source, pathKey, entry), office: regions && officeOf(regions.text, pathKey), fileSha: file.sha, _status: 'published' as const });
      cityTotal++;
    }
  }
  payload.logger.info(`read ${cityTotal} client city pages`);
}

// 9. Franchises (content/franchises/<id>.json, or content/local/ until CMS5 moves them) and their pages; Reno, which
// has its own pages, as an entry without a file
if (want('franchises')) {
  const sites = await store.read(SITES_FILE);
  const reno = sites ? JSON.parse(sites.text).reno : null;
  const entries: Record<string, any>[] = OWN_PAGES.map((id) => ({ id, name: id === 'reno' ? 'Reno' : id, phone: reno?.phone?.display ?? '', kind: 'own' }));
  let pageTotal = 0;
  for (const id of await franchiseIds()) {
    const file = (await readFranchiseFile(id))!;
    const data = JSON.parse(file.text);
    entries.push({ id, ...settingsFromFile(data), kind: 'office', file: file.path, fileSha: file.sha, pageCount: Object.keys(data.pages ?? {}).length });
    for (const [path, page] of Object.entries(data.pages ?? {})) {
      await save('franchise-pages', 'key', { ...pageFromFile(id, path, page as Record<string, any>), fileSha: file.sha, _status: 'published' as const });
      pageTotal++;
    }
  }
  for (const e of entries) {
    const doc = await payload.findByID({ collection: 'franchises', id: e.id, depth: 0, draft: true, disableErrors: true });
    if (!doc) await payload.create({ collection: 'franchises', data: { ...e, _status: 'published' } as any, context: ctx });
    else if (doc._status === 'draft' && !force) kept.push(`franchise ${e.id}`);
    else await payload.update({ collection: 'franchises', id: e.id, data: { ...e, _status: 'published' } as any, context: ctx });
  }
  payload.logger.info(`read ${entries.length} franchises, ${pageTotal} franchise pages`);
}

// 10. Website pages (content/live-pages/<family>/<page>.json); this also tells which franchise pages the site draws from there
const livePaths = new Set<string>();
if (want('site-pages') || want('franchises')) {
  let total = 0;
  for (const dir of (await store.list(LIVE_PAGES_DIR)).filter((f) => !f.split('/').pop()!.includes('.'))) {
    const family: FamilyFile[] = [];
    for (const file of await store.list(dir)) {
      const f = (await store.read(file))!;
      family.push({ file, sha: f.sha, text: f.text, page: JSON.parse(f.text) });
    }
    for (const { page } of family) {
      livePaths.add(page.path);
      if (!want('site-pages')) continue;
      await save('site-pages', 'path', { ...sitePageFromFamily(family, page.path, siteOfPath(page.path)), _status: 'published' as const });
      total++;
    }
  }
  if (total) payload.logger.info(`read ${total} website pages`);
  const { docs } = await payload.find({ collection: 'franchise-pages', limit: 1000, depth: 0, draft: true });
  for (const d of docs) {
    if (Boolean(d.textsElsewhere) !== livePaths.has(d.path)) await payload.update({ collection: 'franchise-pages', id: d.id, data: { textsElsewhere: livePaths.has(d.path) }, draft: d._status === 'draft', context: ctx });
  }
}

// 11. City ad pages, model plans, interior packages, shared questions, Google reviews (src/contentTypes/valueTypes.ts)
for (const type of VALUE_TYPES) {
  if (!want(type.slug)) continue;
  const entries = await type.entries(store);
  for (const e of entries) {
    const texts = await Promise.all(type.files(e).map(async (f) => (await store.read(f))!.text));
    await save(type.slug, 'key', { ...e, ...type.read(texts, e), _status: 'published' as const });
  }
  payload.logger.info(`read ${entries.length} ${type.slug}`);
}

if (kept.length) payload.logger.warn(`not refreshed, unpublished draft (add "-- force" to drop it): ${kept.join(', ')}`);
payload.logger.info('import done');
process.exit(0);
