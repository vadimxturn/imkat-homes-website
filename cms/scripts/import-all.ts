// Load SiteSettings, Posts, Projects, Events, and Models from content/ into Postgres.
import type { Payload } from 'payload';
import { contentStore } from '../src/cityPages/store';
import { SITES_FILE, sitesFromJson } from '../src/contentTypes/sites';
import { POSTS_FILE, postFromEntry, postHtmlFile } from '../src/contentTypes/posts';
import { EVENT_FILES, MODEL_STYLES_FILE, PROJECT_FILES, modelStyleFromEntry } from '../src/contentTypes/cmsLists';
import { LAYOUTS, layoutKey, layoutToEdit, type LayoutFile } from '../src/cityPages/convert';
import { layoutFile } from '../src/globals/CityLayouts';
import { SEO_FILES, seoPageFromEntry } from '../src/contentTypes/seoPages';

export default async function run(payload: Payload) {
  const store = contentStore();
  const ctx = { importing: true };

  // 1. SiteSettings global
  const sitesFile = await store.read(SITES_FILE);
  if (sitesFile) {
    const fields = sitesFromJson(sitesFile.text);
    await payload.updateGlobal({
      slug: 'site-settings',
      data: { fileSha: sitesFile.sha, source: sitesFile.text, main: fields.main, reno: fields.reno, _status: 'published' },
      context: ctx,
    });
    payload.logger.info('imported site-settings');
  }

  // 2. Posts
  const postsFile = await store.read(POSTS_FILE);
  if (postsFile) {
    const entries = JSON.parse(postsFile.text) as Array<Record<string, any>>;
    for (const entry of entries) {
      const htmlFile = await store.read(postHtmlFile(entry.id));
      const f = postFromEntry(entry, htmlFile?.text ?? '');
      const existing = await payload.find({ collection: 'posts', where: { slug: { equals: f.slug } }, limit: 1 });
      const data = { ...f, fileSha: postsFile.sha, htmlSha: htmlFile?.sha ?? '', htmlSource: htmlFile?.text ?? '', _status: 'published' as const };
      if (existing.docs[0]) await payload.update({ collection: 'posts', id: existing.docs[0].id, data, context: ctx });
      else await payload.create({ collection: 'posts', data, context: ctx });
    }
    payload.logger.info(`imported ${entries.length} posts`);
  }

  // 3. Projects
  let projTotal = 0;
  for (const site of ['main', 'reno'] as const) {
    const file = await store.read(PROJECT_FILES[site]);
    if (!file) continue;
    const arr = JSON.parse(file.text) as Array<Record<string, any>>;
    for (const p of arr) {
      const key = `${site}:${p.slug}`;
      const existing = await payload.find({ collection: 'projects', where: { key: { equals: key } }, limit: 1 });
      const data = {
        key, site, slug: p.slug, wpPath: p.wpPath ?? '', fileSha: file.sha,
        title: p.title ?? '', location: p.location ?? '', area: p.area ?? '', bedrooms: p.bedrooms ?? '',
        bathrooms: p.bathrooms ?? '', yearBuilt: p.yearBuilt ?? '', style: p.style ?? '',
        descriptionHtml: p.descriptionHtml ?? '', highlightsHtml: p.highlightsHtml ?? '',
        videoUrl: p.videoUrl ?? '', videoCover: p.videoCover ?? '', tour3dUrl: p.tour3dUrl ?? '',
        featuredPhotos: p.featuredPhotos ?? [], gallery: p.gallery ?? [], _status: 'published' as const,
      };
      if (existing.docs[0]) await payload.update({ collection: 'projects', id: existing.docs[0].id, data, context: ctx });
      else await payload.create({ collection: 'projects', data, context: ctx });
      projTotal++;
    }
  }
  payload.logger.info(`imported ${projTotal} projects`);

  // 4. Events
  let evTotal = 0;
  for (const site of ['main', 'reno'] as const) {
    const file = await store.read(EVENT_FILES[site]);
    if (!file) continue;
    const arr = JSON.parse(file.text) as Array<Record<string, any>>;
    for (const e of arr) {
      const key = `${site}:${e.slug}`;
      const existing = await payload.find({ collection: 'events', where: { key: { equals: key } }, limit: 1 });
      const data = {
        key, site, slug: e.slug, wpPath: e.wpPath ?? '', fileSha: file.sha,
        title: e.title ?? '', date: e.date ?? '', startTime: e.startTime ?? '', endTime: e.endTime ?? '',
        locationName: e.locationName ?? '', address: e.address ?? '',
        heroImageUrl: e.heroImage?.url ?? '', heroImageAlt: e.heroImage?.alt ?? '',
        introHtml: e.introHtml ?? '', _status: 'published' as const,
      };
      if (existing.docs[0]) await payload.update({ collection: 'events', id: existing.docs[0].id, data, context: ctx });
      else await payload.create({ collection: 'events', data, context: ctx });
      evTotal++;
    }
  }
  payload.logger.info(`imported ${evTotal} events`);

  // 5. Models
  const modFile = await store.read(MODEL_STYLES_FILE);
  if (modFile) {
    const obj = JSON.parse(modFile.text) as Record<string, any>;
    let modTotal = 0;
    for (const [slug, val] of Object.entries(obj)) {
      if (slug.startsWith('_')) continue;
      const f = modelStyleFromEntry(slug, val);
      const existing = await payload.find({ collection: 'models', where: { slug: { equals: slug } }, limit: 1 });
      const data = { slug, fileSha: modFile.sha, mode: f.mode as 'keep' | 'swap', styles: f.styles, _status: 'published' as const };
      if (existing.docs[0]) await payload.update({ collection: 'models', id: existing.docs[0].id, data, context: ctx });
      else await payload.create({ collection: 'models', data, context: ctx });
      modTotal++;
    }
    payload.logger.info(`imported ${modTotal} model style rules`);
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
  await payload.updateGlobal({
    slug: 'city-layouts',
    data: { shas, sources, ...layoutFields, _status: 'published' },
    context: ctx,
  });
  payload.logger.info(`imported ${LAYOUTS.length} city layouts`);

  // 7. SeoPages (content/wp/pages*.json)
  let seoTotal = 0;
  for (const site of ['main', 'reno'] as const) {
    const file = await store.read(SEO_FILES[site]);
    if (!file) continue;
    const obj = JSON.parse(file.text) as Record<string, any>;
    for (const [pathKey, entry] of Object.entries(obj)) {
      const f = seoPageFromEntry(site, pathKey, entry);
      const existing = await payload.find({ collection: 'seo-pages', where: { key: { equals: f.key } }, limit: 1 });
      const data = { ...f, fileSha: file.sha, _status: 'published' as const };
      if (existing.docs[0]) await payload.update({ collection: 'seo-pages', id: existing.docs[0].id, data, context: ctx });
      else await payload.create({ collection: 'seo-pages', data, context: ctx });
      seoTotal++;
    }
  }
  payload.logger.info(`imported ${seoTotal} SEO pages`);
}
