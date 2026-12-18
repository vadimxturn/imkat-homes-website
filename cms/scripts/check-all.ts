// Verify SiteSettings, Posts, Projects, Events, and Models read back from Postgres with 0 changes.
// Run: npx payload run scripts/check-all.ts
import { getPayload } from 'payload';
import config from '@payload-config';
import { contentStore } from '../src/cityPages/store';
import { SITES_FILE, sitesToJson } from '../src/contentTypes/sites';
import { POSTS_FILE, postsJsonFromEdit } from '../src/contentTypes/posts';
import { EVENT_FILES, MODEL_STYLES_FILE, PROJECT_FILES, listItemFromEdit, modelStylesJsonFromEdit, updateListJson } from '../src/contentTypes/cmsLists';
import { LAYOUTS, editToLayout, layoutKey, type LayoutFile } from '../src/cityPages/convert';
import { layoutFile } from '../src/globals/CityLayouts';
import { SEO_FILES, seoPagesJsonFromEdit } from '../src/contentTypes/seoPages';

const payload = await getPayload({ config });
const store = contentStore();
const bad: string[] = [];

const sitesDoc = await payload.findGlobal({ slug: 'site-settings' });
const sitesFile = await store.read(SITES_FILE);
if (sitesFile && sitesToJson(sitesFile.text, sitesDoc as any).changed) bad.push('site-settings');

const postsFile = await store.read(POSTS_FILE);
const postsRes = await payload.find({ collection: 'posts', limit: 500 });
if (postsFile) {
  for (const d of postsRes.docs) {
    if (postsJsonFromEdit(postsFile.text, d.slug, d as any).changed) bad.push(`post ${d.slug}`);
  }
}

const projRes = await payload.find({ collection: 'projects', limit: 500 });
for (const d of projRes.docs) {
  const f = await store.read(PROJECT_FILES[d.site]);
  if (f && updateListJson(f.text, d.slug, (o) => listItemFromEdit(o, d as any, ['title', 'location', 'area', 'bedrooms', 'bathrooms', 'yearBuilt', 'style', 'descriptionHtml', 'highlightsHtml', 'videoUrl', 'videoCover', 'tour3dUrl'])).changed) bad.push(`project ${d.key}`);
}

const evRes = await payload.find({ collection: 'events', limit: 500 });
for (const d of evRes.docs) {
  const f = await store.read(EVENT_FILES[d.site]);
  if (f && updateListJson(f.text, d.slug, (o) => ({ ...listItemFromEdit(o, d as any, ['title', 'date', 'startTime', 'endTime', 'locationName', 'address', 'introHtml']), heroImage: { url: d.heroImageUrl ?? '', alt: d.heroImageAlt ?? '' } })).changed) bad.push(`event ${d.key}`);
}

const modFile = await store.read(MODEL_STYLES_FILE);
const modRes = await payload.find({ collection: 'models', limit: 500 });
if (modFile) {
  for (const d of modRes.docs) {
    if (modelStylesJsonFromEdit(modFile.text, d.slug, d.mode, d.styles ?? []).changed) bad.push(`model ${d.slug}`);
  }
}

const layoutsDoc = (await payload.findGlobal({ slug: 'city-layouts' })) as Record<string, any>;
for (const id of LAYOUTS) {
  const f = await store.read(layoutFile(id));
  if (f && editToLayout(id, JSON.parse(f.text) as LayoutFile, layoutsDoc[layoutKey(id)]).changed.length) bad.push(`layout ${id}`);
}

const seoRes = await payload.find({ collection: 'seo-pages', limit: 1000 });
const seoRaw: Record<string, string> = {};
for (const site of ['main', 'reno'] as const) {
  const f = await store.read(SEO_FILES[site]);
  if (f) seoRaw[site] = f.text;
}
for (const d of seoRes.docs) {
  const raw = seoRaw[d.site];
  if (raw && seoPagesJsonFromEdit(raw, d.path, { title: d.title ?? '', description: d.description ?? '', ogImage: d.ogImage ?? '', robots: d.robots ?? '' }).changed) bad.push(`seo ${d.site}:${d.path}`);
}

console.log(`Checked: 1 site-settings, 1 city-layouts (${LAYOUTS.length} layouts), ${seoRes.docs.length} seo-pages, ${postsRes.docs.length} posts, ${projRes.docs.length} projects, ${evRes.docs.length} events, ${modRes.docs.length} models; ${bad.length} would change`);
if (bad.length) console.log(bad.slice(0, 20).join('\n'));
const empty = [seoRes, postsRes, projRes, evRes, modRes].some((r) => !r.docs.length);
if (empty) console.log('A collection is empty: run npm run import:all first');
process.exit(bad.length || empty ? 1 : 0);
