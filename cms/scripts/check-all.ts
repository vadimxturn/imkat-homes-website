// Verify every collection and global read back from Postgres with 0 changes.
// Run: npx payload run scripts/check-all.ts
import { getPayload } from 'payload';
import config from '@payload-config';
import { contentStore } from '../src/cityPages/store';
import { SITES_FILE, sitesToJson } from '../src/contentTypes/sites';
import { MENU_FILES, menuText, menuValues } from '../src/contentTypes/menus';
import { REDIRECTS_FILE, redirectsText } from '../src/contentTypes/redirects';
import { blogFile, blogPath, CATEGORIES_FILE, categoriesText, guideFilesFromEdit, POSTS_FILE, postFileText, postHtmlFile, postSeoText, postValues, type PostSite } from '../src/contentTypes/posts';
import { eventFile, eventFileFromEdit } from '../src/contentTypes/events';
import { projectFile, projectFileFromEdit } from '../src/contentTypes/projects';
import { cleanValues, VALUE_TYPES } from '../src/contentTypes/valueTypes';
import { SEO_FILES, seoPagesJsonFromEdit } from '../src/contentTypes/seoPages';
import { officeOf, REGIONS_FILE } from '../src/contentTypes/cityRegions';
import { CLIENT_CITY_FILES, CLIENT_CITY_SOURCES, clientCitiesJsonFromEdit, clientCityValues } from '../src/contentTypes/clientCities';
import { chainOf, outlineOf, pageWithValues, equal, type FamilyFile } from '../src/contentTypes/sitePages';
import { readFranchiseFile } from '../src/collections/Franchises';
import { fileWithPage, fileWithSettings, pagePartsFromEdit, settingsToFile } from '../src/contentTypes/franchises';

const payload = await getPayload({ config });
const store = contentStore();
const bad: string[] = [];

const sitesDoc = await payload.findGlobal({ slug: 'site-settings' });
const sitesFile = await store.read(SITES_FILE);
if (sitesFile && sitesToJson(sitesFile.text, sitesDoc as any).changed) bad.push('site-settings');

const categories = (await payload.findGlobal({ slug: 'blog-categories', depth: 0 })).categories ?? [];
if (categoriesText(categories.map((c) => c.name ?? '')) !== (await store.read(CATEGORIES_FILE))?.text) bad.push('blog categories');
let menuCount = 0;
for (const site of ['main', 'reno'] as const) {
  const f = await store.read(MENU_FILES[site]);
  const values = ((await payload.findGlobal({ slug: `menu-${site}`, depth: 0 })).values ?? {}) as Record<string, string>;
  menuCount += Object.keys(values).length;
  if (!f || Object.keys(values).length !== Object.keys(menuValues(f.text)).length || menuText(f.text, values) !== f.text) bad.push(`menu-${site}`);
}
const redirectsDoc = await payload.findGlobal({ slug: 'redirects', depth: 0 });
const redirects = (redirectsDoc.list ?? []).map((r) => ({ from: r.from ?? '', to: r.to ?? '' }));
// also when the list is empty: it has to be loaded once
if (!redirectsDoc.fileSha || redirectsText(redirects) !== (await store.read(REDIRECTS_FILE))?.text) bad.push('redirects');
const postsFile = await store.read(POSTS_FILE);
const postsRes = await payload.find({ collection: 'posts', limit: 500 });
const postSeo = { main: (await store.read(SEO_FILES.main))!.text, reno: (await store.read(SEO_FILES.reno))!.text };
for (const d of postsRes.docs as Record<string, any>[]) {
  const values = postValues(d);
  const site = d.site as PostSite;
  if (d.kind === 'guide') {
    const html = await store.read(postHtmlFile(d.slug));
    if (!postsFile || !html || guideFilesFromEdit(postsFile.text, html.text, d.slug, values).changed) bad.push(`post ${d.path}`);
    continue;
  }
  if (d.kind === 'new' && !d.fileSha) continue; // a draft that is not on the website yet
  const f = await store.read(blogFile(site, d.slug));
  if (!f || postFileText(f.text, d.path, values, d).changed || (d.kind === 'wordpress' && postSeoText(postSeo[site], blogPath(site, d.slug), values).changed)) bad.push(`post ${d.path}`);
}

const projRes = await payload.find({ collection: 'projects', limit: 500 });
for (const d of projRes.docs) {
  const f = await store.read(projectFile(d.site, d.slug ?? ''));
  if (!f || projectFileFromEdit(f.text, d as any).changed) bad.push(`project ${d.key}`);
}

const evRes = await payload.find({ collection: 'events', limit: 500 });
for (const d of evRes.docs) {
  const f = await store.read(eventFile(d.site, d.slug ?? ''));
  if (!f || eventFileFromEdit(f.text, d as any).changed) bad.push(`event ${d.key}`);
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

const cityRes = await payload.find({ collection: 'client-city-pages', limit: 1000, depth: 0 });
const cityRaw: Record<string, string> = {};
for (const source of CLIENT_CITY_SOURCES) {
  const f = await store.read(CLIENT_CITY_FILES[source]);
  if (f) cityRaw[source] = f.text;
}
const regions = await store.read(REGIONS_FILE);
for (const d of cityRes.docs) {
  if (regions && (d.office ?? null) !== officeOf(regions.text, d.path)) bad.push(`client city ${d.key}: Regional Office`);
  const raw = cityRaw[d.source];
  if (raw && clientCitiesJsonFromEdit(d.source, raw, d.path, clientCityValues(d)).changed) bad.push(`client city ${d.key}`);
}

const frRes = await payload.find({ collection: 'franchises', limit: 100, depth: 0 });
for (const d of frRes.docs) {
  if (d.kind !== 'office') continue;
  const f = await readFranchiseFile(String(d.id));
  if (!f || fileWithSettings(f.text, settingsToFile(d)).changed) bad.push(`franchise ${d.id}`);
}
const fpRes = await payload.find({ collection: 'franchise-pages', limit: 1000, depth: 0 });
const frRaw: Record<string, string> = {};
for (const d of fpRes.docs) {
  frRaw[d.franchise!] ??= (await readFranchiseFile(d.franchise!))?.text ?? '';
  if (!frRaw[d.franchise!] || fileWithPage(frRaw[d.franchise!], d.path, pagePartsFromEdit(d)).changed) bad.push(`franchise page ${d.key}`);
}

const spRes = await payload.find({ collection: 'site-pages', limit: 1000, depth: 0 });
for (const d of spRes.docs as Record<string, any>[]) {
  const family: FamilyFile[] = [];
  for (const file of [d.file, ...((d.followFiles as string[] | null) ?? [])]) {
    const f = await store.read(file);
    if (f) family.push({ file, sha: f.sha, text: f.text, page: JSON.parse(f.text) });
  }
  const chain = family.length ? chainOf(family, d.path).map((f) => f.page) : null;
  if (!chain || !equal(outlineOf(chain), d.outline) || pageWithValues(chain, d.values).changed.length) bad.push(`website page ${d.path}`);
}

// ad pages, models, packages, questions, reviews: every entry of the website is here, and unchanged
const counts: string[] = [];
let missing = false;
for (const type of VALUE_TYPES) {
  const { docs } = await payload.find({ collection: type.slug, limit: 500, depth: 0 });
  const entries = await type.entries(store);
  counts.push(`${docs.length} ${type.slug}`);
  if (!docs.length) missing = true;
  for (const e of entries) {
    const d = docs.find((x) => x.key === e.key);
    const texts = await Promise.all(type.files(e).map(async (f) => (await store.read(f))!.text));
    if (!d || type.write(texts, e, cleanValues(type, d)).some((t, i) => t !== texts[i])) bad.push(`${type.slug} ${e.key}`);
  }
}

console.log(`Checked: ${counts.join(', ')}, ${spRes.docs.length} website pages, ${frRes.docs.length} franchises, ${fpRes.docs.length} franchise pages, ${cityRes.docs.length} client city pages, 1 site-settings, ${categories.length} blog categories, ${menuCount} menu texts and links, ${redirects.length} redirects, ${seoRes.docs.length} seo-pages, ${postsRes.docs.length} posts, ${projRes.docs.length} projects, ${evRes.docs.length} events; ${bad.length} would change`);
if (bad.length) console.log(bad.slice(0, 20).join('\n'));
const empty = [spRes, cityRes, seoRes, postsRes, projRes, evRes].some((r) => !r.docs.length) || missing;
if (empty) console.log('A collection is empty: run npm run import:all first');
process.exit(bad.length || empty ? 1 : 0);
