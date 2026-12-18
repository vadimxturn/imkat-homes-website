// Loads SiteSettings, Posts, Projects, Events, Models, CityLayouts and SeoPages from content/ into Postgres. An entry with
// an unpublished draft is left alone and listed, unless `force`. City pages have their own script (scripts/import.ts).
// Run: npm run import:all [-- force]   (payload run drops --flags, so it is a plain word)
import { getPayload } from 'payload';
import config from '@payload-config';
import { contentStore } from '../src/cityPages/store';
import { SITES_FILE, sitesFromJson } from '../src/contentTypes/sites';
import { POSTS_FILE, postFromEntry, postHtmlFile } from '../src/contentTypes/posts';
import { EVENT_FILES, MODEL_STYLES_FILE, PROJECT_FILES, modelStyleFromEntry } from '../src/contentTypes/cmsLists';
import { LAYOUTS, layoutKey, layoutToEdit, type LayoutFile } from '../src/cityPages/convert';
import { layoutFile } from '../src/globals/CityLayouts';
import { SEO_FILES, seoPageFromEntry } from '../src/contentTypes/seoPages';

const payload = await getPayload({ config });
const store = contentStore();
const ctx = { importing: true };
const force = process.argv.includes('force');
const kept: string[] = [];
payload.logger.info(`importing from ${store.name} into ${new URL(process.env.DATABASE_URL!).hostname}`);

type Entries = 'posts' | 'projects' | 'events' | 'models' | 'seo-pages';
async function save(collection: Entries, field: 'slug' | 'key', data: Record<string, any>) {
  const { docs } = await payload.find({ collection, where: { [field]: { equals: data[field] } }, limit: 1, depth: 0, draft: true });
  const doc = docs[0];
  if (!doc) await payload.create({ collection, data: data as any, context: ctx });
  else if (doc._status === 'draft' && !force) kept.push(`${collection} ${data[field]}`);
  else await payload.update({ collection, id: doc.id, data: data as any, context: ctx });
}
async function saveGlobal(slug: 'site-settings' | 'city-layouts', data: Record<string, any>) {
  const doc = await payload.findGlobal({ slug, depth: 0, draft: true });
  // a global that was never saved has no date
  if (doc.updatedAt && doc._status === 'draft' && !force) kept.push(slug);
  else await payload.updateGlobal({ slug, data: data as any, context: ctx });
}

// 1. SiteSettings global
const sitesFile = await store.read(SITES_FILE);
if (sitesFile) {
  const fields = sitesFromJson(sitesFile.text);
  await saveGlobal('site-settings', { fileSha: sitesFile.sha, source: sitesFile.text, main: fields.main, reno: fields.reno, _status: 'published' });
  payload.logger.info('read site-settings');
}

// 2. Posts
const postsFile = await store.read(POSTS_FILE);
if (postsFile) {
  const entries = JSON.parse(postsFile.text) as Array<Record<string, any>>;
  for (const entry of entries) {
    const htmlFile = await store.read(postHtmlFile(entry.id));
    const f = postFromEntry(entry, htmlFile?.text ?? '');
    const data = { ...f, fileSha: postsFile.sha, htmlSha: htmlFile?.sha ?? '', htmlSource: htmlFile?.text ?? '', _status: 'published' as const };
    await save('posts', 'slug', data);
  }
  payload.logger.info(`read ${entries.length} posts`);
}

// 3. Projects
let projTotal = 0;
for (const site of ['main', 'reno'] as const) {
  const file = await store.read(PROJECT_FILES[site]);
  if (!file) continue;
  const arr = JSON.parse(file.text) as Array<Record<string, any>>;
  for (const p of arr) {
    const key = `${site}:${p.slug}`;
    const data = {
      key, site, slug: p.slug, wpPath: p.wpPath ?? '', fileSha: file.sha,
      title: p.title ?? '', location: p.location ?? '', area: p.area ?? '', bedrooms: p.bedrooms ?? '',
      bathrooms: p.bathrooms ?? '', yearBuilt: p.yearBuilt ?? '', style: p.style ?? '',
      descriptionHtml: p.descriptionHtml ?? '', highlightsHtml: p.highlightsHtml ?? '',
      videoUrl: p.videoUrl ?? '', videoCover: p.videoCover ?? '', tour3dUrl: p.tour3dUrl ?? '',
      featuredPhotos: p.featuredPhotos ?? [], gallery: p.gallery ?? [], _status: 'published' as const,
    };
    await save('projects', 'key', data);
    projTotal++;
  }
}
payload.logger.info(`read ${projTotal} projects`);

// 4. Events
let evTotal = 0;
for (const site of ['main', 'reno'] as const) {
  const file = await store.read(EVENT_FILES[site]);
  if (!file) continue;
  const arr = JSON.parse(file.text) as Array<Record<string, any>>;
  for (const e of arr) {
    const key = `${site}:${e.slug}`;
    const data = {
      key, site, slug: e.slug, wpPath: e.wpPath ?? '', fileSha: file.sha,
      title: e.title ?? '', date: e.date ?? '', startTime: e.startTime ?? '', endTime: e.endTime ?? '',
      locationName: e.locationName ?? '', address: e.address ?? '',
      heroImageUrl: e.heroImage?.url ?? '', heroImageAlt: e.heroImage?.alt ?? '',
      introHtml: e.introHtml ?? '', _status: 'published' as const,
    };
    await save('events', 'key', data);
    evTotal++;
  }
}
payload.logger.info(`read ${evTotal} events`);

// 5. Models
const modFile = await store.read(MODEL_STYLES_FILE);
if (modFile) {
  const obj = JSON.parse(modFile.text) as Record<string, any>;
  let modTotal = 0;
  for (const [slug, val] of Object.entries(obj)) {
    if (slug.startsWith('_')) continue;
    const f = modelStyleFromEntry(slug, val);
    const data = { slug, fileSha: modFile.sha, mode: f.mode as 'keep' | 'swap', styles: f.styles, _status: 'published' as const };
    await save('models', 'slug', data);
    modTotal++;
  }
  payload.logger.info(`read ${modTotal} model style rules`);
}

// 6. CityLayouts global
const shas: Record<string, string> = {};
const sources: Record<string, string> = {};
const layoutFields: Record<string, any> = {};
for (const id of LAYOUTS) {
  const f = await store.read(layoutFile(id));
  if (!f) continue;
  shas[id] = f.sha;
  sources[id] = f.text;
  layoutFields[layoutKey(id)] = layoutToEdit(id, JSON.parse(f.text) as LayoutFile);
}
await saveGlobal('city-layouts', { shas, sources, ...layoutFields, _status: 'published' });
payload.logger.info(`read ${LAYOUTS.length} city layouts`);

// 7. SeoPages (content/wp/pages*.json)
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
if (kept.length) payload.logger.warn(`not refreshed, unpublished draft (add "-- force" to drop it): ${kept.join(', ')}`);
payload.logger.info('import done');
process.exit(0);
