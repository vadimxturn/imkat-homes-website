// The office that serves each city page (content/city-regions.json, read by lib/regions.mjs on the website): one file for
// all cities, keyed by the city's oldest address, which is the `path` of its record here. A city's page is at
// /<office>/cities/<slug>/. `before` lists the office addresses it had earlier, all of which redirect to the current one;
// a city that never moved has no `before`.
// The file is JSON.stringify(data, null, 1) with a newline at the end, so a move changes only that city's entry.

export const REGIONS_FILE = 'content/city-regions.json';

/** The offices with city pages. Reno's cities stay with Reno (owner, 2026-12-25), so it is never a choice. */
export const OFFICES = [
  { label: 'Sacramento', value: 'sacramento' },
  { label: 'Walnut Creek', value: 'walnut-creek' },
  { label: 'Bay Area', value: 'bay-area' },
  { label: 'San Jose', value: 'san-jose' },
  { label: 'Stockton', value: 'stockton' },
  { label: 'Reno', value: 'reno' },
];
export const officeName = (office: string) => OFFICES.find((o) => o.value === office)?.label ?? office;
export const isOffice = (v: unknown) => OFFICES.some((o) => o.value === v);

interface CityRegion { office: string; slug: string; name: string; before?: string[] }
const citiesIn = (text: string) => (JSON.parse(text) as { cities: Record<string, CityRegion> }).cities;
const addressAt = (office: string, slug: string) => `/${office}/cities/${slug}/`;

/** The office of a city on the website, or null when the file does not have the city */
export const officeOf = (text: string, path: string): string | null => citiesIn(text)[path]?.office ?? null;

/** Why this city cannot go to that office, or null */
export function moveProblem(text: string, path: string, to: string): string | null {
  const cities = citiesIn(text);
  const city = cities[path];
  if (!city) return `${path} is not in ${REGIONS_FILE}`;
  if (!isOffice(to)) return `"${to}" is not an office. Choose one of the list`;
  if (city.office === to) return null;
  if (city.office === 'reno' || to === 'reno') return 'a city cannot move between Reno and a California office';
  const address = addressAt(to, city.slug);
  for (const [other, c] of Object.entries(cities)) {
    if (other === path) continue;
    if (addressAt(c.office, c.slug) === address) return `${c.name} already has the address ${address}`;
    if (other === address || c.before?.includes(address)) return `${c.name} had the address ${address} before, and it still leads there`;
  }
  if (!Object.entries(cities).some(([other, c]) => other !== path && c.office === city.office))
    return `${city.name} is the last city of the ${officeName(city.office)} office, whose list page needs at least one`;
  return null;
}

/** The file with one city at another office: the address it leaves goes into `before`, the one it gets comes out of it */
export function movedCity(text: string, path: string, to: string): string {
  const data = JSON.parse(text) as { cities: Record<string, CityRegion> };
  const city = data.cities[path]!;
  if (city.office === to) return text;
  const left = addressAt(city.office, city.slug);
  const address = addressAt(to, city.slug);
  data.cities[path] = { ...city, office: to, before: [...(city.before ?? []).filter((p) => p !== address && p !== left), left] };
  return `${JSON.stringify(data, null, 1)}\n`;
}
