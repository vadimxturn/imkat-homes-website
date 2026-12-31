// The city lists on the office sites (owner, 2026-12-23, lib/regions.mjs): /cities/ shows only the offices, and each
// office's /<office>/cities/ lists only the cities it serves, at their new addresses. Read from content/city-regions.json
// when the site is built, so a city moved there (or added with its page) shows in its office's list by itself.
import fs from 'node:fs';
import path from 'node:path';
import { citiesOf, regionOffices } from '@/lib/regions.mjs';
import { officeSites } from '@/lib/franchises.mjs';
import { arizonaCopyDeep } from '@/lib/text/arizona.mjs';
import type { LivePage } from '@/types/livePage';
import { withMainPhone } from '@/lib/text/phone';

type Section = Record<string, unknown>;
type CityCard = { city: string; photo: { src: string; alt: string; width: number; height: number }; title: string; href: string; label: string; description: string };

let extra: Record<string, { name: string; hero?: string; intro?: string }> | undefined;
const extraCities = () => (extra ??= withMainPhone(JSON.parse(fs.readFileSync(path.join(process.cwd(), 'content', 'extra', 'cities.json'), 'utf8'))));
const firstSentence = (text: string) => (text.match(/^[\s\S]*?[.!?](?=\s|$)/)?.[0] ?? text).trim();
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function withRegionLists(page: LivePage): LivePage {
  const sections = page.sections as unknown as Record<string, Section>;
  // the main list: the offices only
  if (page.path === '/cities/') return { ...page, order: page.order.filter((s) => s !== 'client/cityAreas') };
  const office = page.path.match(/^\/([a-z0-9-]+)\/cities\/$/)?.[1];
  if (!office || !regionOffices.includes(office)) return page;
  const cities = citiesOf(office);
  // an office list in the main list's design: the city boxes, this office's cities only
  const areas = sections['client/cityAreas'];
  // an office outside California (Phoenix) leaves out the map of the California offices
  const arizona = officeSites.find((o: { site: string; state?: string }) => o.site === office)?.state === 'AZ';
  const order = arizona ? page.order.filter((n) => n !== 'client/coverage') : page.order;
  if (areas) {
    const listed = { ...page.sections, 'client/cityAreas': { ...areas, cities: cities.map((c) => ({ name: c.name, href: c.path })) } };
    return { ...page, order, sections: (arizona ? arizonaCopyDeep(listed) : listed) as LivePage['sections'] };
  }
  // the Reno list: its photo cards, with a card for each California town the Reno office serves (Lake Tahoe)
  const find = sections.findCity as { cards?: CityCard[] } | undefined;
  const cards = (find as { cards?: CityCard[] } | undefined)?.cards ?? (find as unknown as { cities?: { cards?: CityCard[] } })?.cities?.cards;
  if (find && cards) {
    const have = new Set(cards.map((c) => c.href));
    const added: CityCard[] = cities
      .filter((c) => !have.has(c.path))
      .map((c) => {
        const e = extraCities()[c.from];
        return {
          city: c.name.toLowerCase(),
          photo: { src: e?.hero ?? '', alt: c.name, width: 1024, height: 576 },
          title: `${c.name}, CA`,
          href: c.path,
          label: c.name,
          description: `<p>${esc(firstSentence(e?.intro ?? `ADUs in ${c.name}, from the Reno office.`))}</p>`,
        };
      });
    if (!added.length) return page;
    const all = [...cards, ...added].sort((a, b) => a.label.localeCompare(b.label));
    const findCity = 'cards' in find ? { ...find, cards: all } : { ...find, cities: { ...(find as unknown as { cities: Section }).cities, cards: all } };
    return { ...page, sections: { ...page.sections, findCity } as LivePage['sections'] };
  }
  return page;
}
