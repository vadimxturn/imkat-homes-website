// The client's city pages (V4a in HANDOFF.md): main, office-site and Reno cities in his December design. The site draws
// them from content/cities/cities.json, content/extra/cities.json and content/extra/reno-cities.json, so Publish writes
// the city's values back into its entry in that file (src/contentTypes/clientCities.ts). npm run import:all fills it.
// The office that serves the city is in content/city-regions.json (src/contentTypes/cityRegions.ts): a super admin moves a
// city to another office, and Publish then writes that file too.
import { APIError, type CollectionConfig, type Field } from 'payload';
import { assertCanPublish, isSuper, siteAccess } from '../access/roles';
import { SITE_OF, siteField } from '../access/sites';
import { mediaPhoto } from '../cityPages/media';
import { ConflictError, contentStore } from '../cityPages/store';
import { mergeValues } from '../contentTypes/mergePublish';
import { ownRedirectAt, REDIRECTS_FILE } from '../contentTypes/redirects';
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
import { isOffice, movedCity, moveProblem, officeName, officeOf, OFFICES, REGIONS_FILE } from '../contentTypes/cityRegions';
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
        if (context.importing || !originalDoc) return data;
        if (data.office != null && !isOffice(data.office)) throw new APIError(`Not saved. "${data.office}" is not an office. Choose one of the list.`, 400, null, true);
        if (data._status !== 'published') return data;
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

        // the office, merged the same way; an empty one was never loaded here (before the import) and changes nothing
        const regions = await store.read(REGIONS_FILE);
        const siteOffice = regions && officeOf(regions.text, originalDoc.path);
        const wanted = (data.office === undefined ? originalDoc.office : data.office) || loadedDoc.office;
        const merged = mergeValues({ office: 'Regional Office' }, { office: loadedDoc.office }, { office: wanted }, { office: siteOffice });
        if (wanted !== loadedDoc.office && wanted !== siteOffice && !isSuper(req)) throw new APIError('Not published. Only a super admin can move a city to another office.', 403, null, true);
        if (merged.clash.length)
          throw new APIError(`Not published. The Regional Office on the website is ${siteOffice ? officeName(siteOffice) : 'not set'}, not the one loaded here. Re-import (npm run import:all -- client-cities), then make your change.`, 409, null, true);
        const office = merged.values.office as string | null;
        const moves = Boolean(regions && office && office !== siteOffice);
        const wrong = moves && moveProblem(regions!.text, originalDoc.path, office!);
        if (wrong) throw new APIError(`Not published. Regional Office: ${wrong}.`, 400, null, true);
        // a redirect made in the CMS at the city's new address would catch its page
        const address = moves && JSON.parse(regions!.text).cities[originalDoc.path].slug;
        const caught = moves && ownRedirectAt((await store.read(REDIRECTS_FILE))?.text, `/${office}/cities/${address}/`);
        if (caught) throw new APIError(`Not published. Regional Office: /${office}/cities/${address}/ is an old address that leads to ${caught}. Take it out of Redirects first.`, 400, null, true);
        data.office = office;

        const { text: next, changed } = clientCitiesJsonFromEdit(source, cur.text, originalDoc.path, values);
        const synced = clientCityFromEntry(source, originalDoc.path, clientCityEntries(source, next).find(([p]) => p === originalDoc.path)![1]);
        for (const k of ['options', 'stats', 'hero_checks', 'nearby']) if (synced[k] === null) delete synced[k];
        Object.assign(data, synced);

        const who = (req.user as { name?: string } | null)?.name || 'a CMS user';
        if (changed) {
          try {
            data.fileSha = await store.write(file, next, cur.sha, `CMS city: ${originalDoc.path}, by ${who}`);
          } catch (e) {
            if (e instanceof ConflictError) throw new APIError(`${e.message}. Re-import before editing.`, 409, null, true);
            throw e;
          }
        }
        if (moves) {
          // the second file: when it fails, the texts are on the website already, and publishing again writes only the office
          try {
            await store.write(REGIONS_FILE, movedCity(regions!.text, originalDoc.path, office!), regions!.sha, `CMS city: ${originalDoc.path} moved from ${officeName(siteOffice!)} to ${officeName(office!)}, by ${who}`);
          } catch (e) {
            req.payload.logger.error(e);
            const why = e instanceof ConflictError ? 'someone changed the list of offices at the same moment' : e instanceof APIError ? e.message : 'the files of the website could not be written';
            throw new APIError(
              `${changed ? 'Only partly published. Saved: the texts of the city. Not saved: the' : 'Not published. Nothing was saved, also not the'} move from ${officeName(siteOffice!)} to ${officeName(office!)} (${why}). Publish again to finish.`,
              e instanceof ConflictError ? 409 : e instanceof APIError ? e.status : 500,
              null,
              true,
            );
          }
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
      // not "region": that is a text of the page
      name: 'office',
      label: 'Regional Office',
      type: 'select',
      options: OFFICES,
      // a city never moves between Reno and a California office
      filterOptions: ({ data, options }) => options.filter((o) => ((typeof o === 'string' ? o : o.value) === 'reno') === (data?.office === 'reno')),
      // read only for the other roles, and for a city of the Reno office
      access: { update: ({ req, doc }) => isSuper(req) && doc?.office !== 'reno' },
      hooks: {
        // also in a draft, which Payload does not check. Here, because a value the user may not change is taken out after this
        beforeValidate: [
          ({ value, originalDoc, context, req }) => {
            if (!context.importing && isSuper(req) && value && (value === 'reno') !== (originalDoc?.office === 'reno'))
              throw new APIError('Not saved. Regional Office: a city cannot move between Reno and a California office.', 400, null, true);
            return value;
          },
        ],
      },
      admin: {
        position: 'sidebar',
        isClearable: false,
        description: 'The office whose site shows this city. A super admin can choose another one: after Publish the page moves to that office, and its earlier addresses redirect there. Cities of the Reno office stay with Reno.',
      },
    },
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
