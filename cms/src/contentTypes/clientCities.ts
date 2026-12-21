// The client's city pages (content/client-design.json, V4a in HANDOFF.md): the site draws them with his December
// CityTemplate from three files, not from content/city-pages/ (the City pages collection). Each city is one entry:
//   content/cities/cities.json        main  91 pages, a list (the entry's `path` is its address)
//   content/extra/cities.json         office  141 pages, an object keyed by address
//   content/extra/reno-cities.json    reno  26 pages, an object keyed by address
// All three are JSON.stringify(data, null, 1) with no newline at the end, so a city written back unchanged gives the
// file back byte for byte, and an edit changes only the edited values.

type Obj = Record<string, any>;
export type ClientCitySource = 'main' | 'office' | 'reno';

export const CLIENT_CITY_FILES: Record<ClientCitySource, string> = {
  main: 'content/cities/cities.json',
  office: 'content/extra/cities.json',
  reno: 'content/extra/reno-cities.json',
};
export const CLIENT_CITY_SOURCES = Object.keys(CLIENT_CITY_FILES) as ClientCitySource[];

/** Text values the editor can change, with their labels (a key a file does not have stays out of that file) */
export const CLIENT_CITY_TEXTS: Record<string, string> = {
  name: 'City name',
  county: 'County',
  region: 'Region',
  title: 'Search title',
  description: 'Search description',
  hero: 'Hero photo address',
  heroAlt: 'Hero photo alt text',
  h_hero: 'Hero heading (h1)',
  intro: 'Hero text',
  h_trusted: 'Trusted heading',
  trusted: 'Trusted text',
  h_rules: 'Rules heading',
  regulations: 'Rules text',
  rules: 'Rules text',
  h_areas: 'Areas heading',
  areas: 'Areas text',
  h_options: 'ADU options heading',
  options_lead: 'ADU options intro',
  opt_detached: 'Detached ADU text',
  opt_attached: 'Attached ADU text',
  opt_garage: 'Garage conversion text',
  h_estimate: 'Estimate heading',
  estimate: 'Estimate text',
  h_process: 'Process heading',
  process: 'Process text',
  h_reasons: 'Reasons heading',
  reasons: 'Reasons text',
  projects_text: 'Projects text',
  h_cta: 'Closing heading',
  cta: 'Closing text',
};
/** Lists the editor can change: options {title, text}, stats {value, label}, heroChecks (text lines), nearby (addresses) */
export const CLIENT_CITY_LISTS: Record<string, string> = {
  options: 'ADU options',
  stats: 'Stats row',
  hero_checks: 'Hero check marks',
  nearby: 'Nearby cities',
};
/** Everything the merge on publish compares, with labels for its messages */
export const CLIENT_CITY_LABELS: Record<string, string> = { ...CLIENT_CITY_TEXTS, ...CLIENT_CITY_LISTS };

/** Main-site search title and description are read from content/wp/pages.json (SEO Pages), not from cities.json */
export const seoElsewhere = (source: ClientCitySource) => source === 'main';

export function clientCityEntries(source: ClientCitySource, text: string): Array<[string, Obj]> {
  const data = JSON.parse(text);
  return source === 'main' ? (data as Obj[]).map((e) => [e.path as string, e]) : Object.entries(data as Record<string, Obj>);
}

// Payload's array fields hold objects and add an `id` to each row: the files keep plain values
const toRows = (key: string, v: unknown) =>
  Array.isArray(v) ? v.map((x) => (key === 'hero_checks' || key === 'nearby' ? { value: x } : { ...x })) : v;
const fromRows = (key: string, v: unknown) => {
  if (!Array.isArray(v)) return v;
  if (key === 'hero_checks' || key === 'nearby') return v.map((r: Obj) => r?.value ?? '');
  return v.map(({ id, ...rest }: Obj) => (key === 'stats' ? { value: rest.value ?? '', label: rest.label ?? '' } : { title: rest.title ?? '', text: rest.text ?? '' }));
};

/** The CMS record of one city: the values of the file, plus which keys the file has (`keys`, read only) */
export function clientCityFromEntry(source: ClientCitySource, pathKey: string, entry: Obj): Obj {
  const rec: Obj = { key: `${source}:${pathKey}`, source, path: pathKey, keys: Object.keys(entry).join(' ') };
  for (const k of Object.keys(CLIENT_CITY_TEXTS)) rec[k] = typeof entry[k] === 'string' ? entry[k] : null;
  for (const k of Object.keys(CLIENT_CITY_LISTS)) rec[k] = k in entry ? toRows(k, entry[k]) : null;
  return rec;
}

/** The record's values in the shape of the file, for comparing with the file (same keys as clientCityFromEntry) */
export function clientCityValues(rec: Obj): Obj {
  const out: Obj = {};
  for (const k of Object.keys(CLIENT_CITY_TEXTS)) out[k] = rec[k] ?? null;
  for (const k of Object.keys(CLIENT_CITY_LISTS)) out[k] = rec[k] == null ? null : fromRows(k, rec[k]);
  return out;
}

/**
 * The file with one city's values replaced. `values` are in file shape (clientCityValues). A key the entry does not
 * have is added only when it has a value (heroAlt, for one); the order of the other keys stays as it was.
 */
export function clientCitiesJsonFromEdit(source: ClientCitySource, text: string, pathKey: string, values: Obj): { text: string; changed: boolean } {
  const data = JSON.parse(text);
  const entries = clientCityEntries(source, text);
  const at = entries.findIndex(([p]) => p === pathKey);
  if (at < 0) return { text, changed: false };
  const orig = entries[at][1];
  const next: Obj = {};
  for (const k of Object.keys(orig)) {
    if (!(k in values) || values[k] === undefined) next[k] = orig[k];
    else if (values[k] === null) next[k] = typeof orig[k] === 'string' ? '' : orig[k];
    else next[k] = values[k];
  }
  for (const [k, v] of Object.entries(values)) {
    if (!(k in orig) && v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && !v.length)) next[k] = v;
  }
  if (source === 'main') (data as Obj[])[at] = next;
  else (data as Obj)[pathKey] = next;
  const out = JSON.stringify(data, null, 1) + (text.endsWith('\n') ? '\n' : '');
  return { text: out, changed: out !== text };
}
