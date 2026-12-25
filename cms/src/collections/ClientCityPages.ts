// The client's city pages (V4a in HANDOFF.md): main, office-site and Reno cities in his December design. The site draws
// them from content/cities/cities.json, content/extra/cities.json and content/extra/reno-cities.json, so Publish writes
// the city's values back into its entry in that file (src/contentTypes/clientCities.ts). npm run import:all fills it.
import { APIError, type CollectionConfig, type Field } from 'payload';
import { assertCanPublish, siteAccess } from '../access/roles';
import { SITE_OF, siteField } from '../access/sites';
import { mediaPhoto } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { mergeValues } from '../contentTypes/mergePublish';
import { textProblem } from '../contentTypes/sitePages';
import { bySite, noOwnPages, onWebsite, SUPER_ONLY } from '../admin/plain';
import {
  CLIENT_CITY_FILES,
  CLIENT_CITY_LABELS,
  CLIENT_CITY_TEXTS,
  clientCitiesJsonFromEdit,
  clientCityEntries,
  clientCityFromEntry,
  clientCityValues,
  seoElsewhere,
  type ClientCitySource,
} from '../contentTypes/clientCities';
import { restoreAsDraft } from './restoreAsDraft';

const has = (data: Record<string, any> | undefined, key: string) => String(data?.keys ?? '').split(' ').includes(key);
const SHORT = new Set(['name', 'county', 'region', 'title', 'hero', 'heroAlt']);

const text = (name: string): Field => {
  // a field shows when the city's file has it; the alt text can be added to any city
  const admin = {
    condition: (data: Record<string, any>) => (name === 'title' || name === 'description' ? has(data, name) && !seoElsewhere(data.source) : name === 'heroAlt' || has(data, name)),
  };
  const label = CLIENT_CITY_TEXTS[name];
  return SHORT.has(name) || name.startsWith('h_') ? { name, label, type: 'text', admin } : { name, label, type: 'textarea', admin };
};
const onlyIf = (name: string) => ({ condition: (data: Record<string, any>) => has(data, name) });

function isImagePathOrHttps(v: unknown): boolean {
  if (typeof v !== 'string') return false;
  if (/^\/(?!\/|api\/media\/)[^\s"<>]+$/.test(v)) return true;
  if (/^https:\/\/[^\s"<>]+$/.test(v)) {
    try { return Boolean(new URL(v).hostname); } catch {}
  }
  return false;
}

function cityProblem(values: Record<string, any>, siteValues: Record<string, any>, labels: Record<string, string>, path: string): string | null {
  for (const [k, label] of Object.entries(labels)) {
    const v = values[k];
    const before = siteValues[k];
    if (v == null) continue;
    if (k === 'hero') {
      if (!isImagePathOrHttps(v)) return `Not published. ${label} must be a path starting with / or an https:// address.`;
      continue;
    }
    if (k === 'heroAlt') {
      if (v === '') continue;
      const why = textProblem(v, typeof before === 'string' ? before : '', 'text', path);
      if (why) return `Not published. ${label} ${why}.`;
      continue;
    }
    if (Array.isArray(v)) {
      const prev = Array.isArray(before) ? before : [];
      for (const [i, item] of v.entries()) {
        if (typeof item === 'string') {
          const why = textProblem(item, typeof prev[i] === 'string' ? prev[i] : '', 'text', path);
          if (why) return `Not published. ${label} item ${i + 1} ${why}.`;
        } else if (item && typeof item === 'object') {
          for (const sub of Object.keys(item)) {
            const why = textProblem(item[sub], prev[i]?.[sub] ?? '', 'text', path);
            if (why) return `Not published. ${label} item ${i + 1} (${sub}) ${why}.`;
          }
        }
      }
      continue;
    }
    const why = textProblem(v, typeof before === 'string' ? before : '', 'text', path);
    if (why) return `Not published. ${label} ${why}.`;
  }
  return null;
}

export const ClientCityPages: CollectionConfig = {
  slug: 'client-city-pages',
  dbName: 'client_city',
  labels: { singular: 'City page', plural: 'City pages' },
  admin: {
    useAsTitle: 'name',
    group: 'Pages',
    defaultColumns: ['name', 'franchise', '_status', 'updatedAt'],
    listSearchableFields: ['name', 'path'],
    description: 'The city pages of every site. Save keeps a draft; Publish puts it on the website within a few minutes. Search titles are under SEO.',
    preview: (doc) => onWebsite(doc.path),
    baseFilter: bySite(),
    hidden: noOwnPages,
  },
  versions: { drafts: true, maxPerDoc: 50 },
  access: siteAccess(),
  hooks: restoreAsDraft({
    beforeChange: [
      async ({ data, originalDoc, req, context }) => {
        if (context.importing || data._status !== 'published' || !originalDoc) return data;
        assertCanPublish(req, originalDoc);

        const source = originalDoc.source as ClientCitySource;
        const file = CLIENT_CITY_FILES[source];
        const store = contentStore();
        const cur = await store.read(file);
        if (!cur) throw new APIError(`Missing ${file}`, 500, null, true);
        const entry = clientCityEntries(source, cur.text).find(([p]) => p === originalDoc.path)?.[1];
        if (!entry) throw new APIError(`${originalDoc.path} is no longer in ${file}.`, 409, null, true);

        if (data.heroMedia) {
          const photo = await mediaPhoto(data.heroMedia, req);
          data.hero = photo.url;
          if (!data.heroAlt && photo.alt) data.heroAlt = photo.alt;
          data.heroMedia = null;
        }

        // one file holds every city: a value changed on the site since it was loaded here is kept, not overwritten
        const loadedDoc = await req.payload.findByID({ collection: 'client-city-pages', id: originalDoc.id, depth: 0, draft: false, overrideAccess: true, req });
        const labels = { ...CLIENT_CITY_LABELS };
        if (seoElsewhere(source)) {
          delete labels.title;
          delete labels.description;
        }
        const siteValues = clientCityValues(clientCityFromEntry(source, originalDoc.path, entry));
        const { values, clash } = mergeValues(
          labels,
          clientCityValues(loadedDoc),
          clientCityValues({ ...originalDoc, ...data }),
          siteValues,
        );
        if (clash.length)
          throw new APIError(`Not published, someone changed this on the website after it was loaded here: ${clash.map((k) => labels[k]).join(', ')}. Re-import (npm run import:all -- client-cities), then make your change.`, 409, null, true);

        const problem = cityProblem(values, siteValues, labels, originalDoc.path);
        if (problem) throw new APIError(problem, 400, null, true);

        const { text: next, changed } = clientCitiesJsonFromEdit(source, cur.text, originalDoc.path, values);
        const synced = clientCityFromEntry(source, originalDoc.path, clientCityEntries(source, next).find(([p]) => p === originalDoc.path)![1]);
        for (const k of ['options', 'stats', 'hero_checks', 'nearby']) if (synced[k] === null) delete synced[k];
        Object.assign(data, synced);
        if (!changed) return data;

        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        try {
          data.fileSha = await store.write(file, next, cur.sha, `CMS city: ${originalDoc.path}, by ${who}`);
        } catch (e) {
          if (e instanceof ConflictError) throw new APIError(`${e.message}. Re-import before editing.`, 409, null, true);
          throw e;
        }
        return data;
      },
    ],
  }),
  fields: [
    siteField(SITE_OF.byPath),
    { name: 'key', type: 'text', required: true, unique: true, index: true, admin: { hidden: true } },
    { name: 'fileSha', type: 'text', required: true, admin: { hidden: true } },
    { name: 'keys', type: 'text', admin: { hidden: true } },
    { name: 'source', type: 'select', required: true, options: ['main', 'office', 'reno'], admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    { name: 'path', type: 'text', required: true, admin: { readOnly: true, position: 'sidebar', components: { Field: SUPER_ONLY } } },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Hero',
          fields: [
            ...['name', 'county', 'region', 'title', 'description', 'h_hero', 'intro'].map(text),
            { name: 'heroMedia', label: 'Upload a new hero photo (optional)', type: 'upload', relationTo: 'media' },
            ...['hero', 'heroAlt'].map(text),
            { name: 'hero_checks', label: 'Hero check marks', type: 'array', admin: onlyIf('hero_checks'), fields: [{ name: 'value', label: 'Line', type: 'text' }] },
          ],
        },
        {
          label: 'Sections',
          fields: [
            ...['h_trusted', 'trusted', 'h_rules', 'regulations', 'rules', 'h_areas', 'areas', 'h_options', 'options_lead'].map(text),
            {
              name: 'options',
              label: 'ADU options',
              type: 'array',
              admin: onlyIf('options'),
              fields: [
                { name: 'title', type: 'text' },
                { name: 'text', type: 'textarea' },
              ],
            },
            ...['opt_detached', 'opt_attached', 'opt_garage', 'h_estimate', 'estimate', 'h_process', 'process', 'h_reasons', 'reasons', 'projects_text', 'h_cta', 'cta'].map(text),
          ],
        },
        {
          label: 'Stats and nearby',
          fields: [
            {
              name: 'stats',
              label: 'Stats row',
              type: 'array',
              admin: onlyIf('stats'),
              fields: [
                { name: 'value', type: 'text' },
                { name: 'label', type: 'text' },
              ],
            },
            { name: 'nearby', label: 'Nearby cities (addresses such as /cities/davis-adu-builder/)', type: 'array', admin: onlyIf('nearby'), fields: [{ name: 'value', label: 'Address', type: 'text' }] },
          ],
        },
      ],
    },
  ],
};
