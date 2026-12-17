// The Nevada city pages (/reno/cities/<slug>/). Their content is drawn by components/templates/CityTemplate.tsx from
// content/extra/reno-cities.json; here the captured page records keep their title, description and address, and get
// structured data for the area they serve.
import cities from '@/content/extra/reno-cities.json';
import recaptured from '@/content/wp/recaptured.json';
import { localBusinessSchema } from '@/lib/schema/business';
import type { PageRecord } from '@/types/content';

const CITIES = cities as Record<string, { name: string }>;

export function buildRenoCities(pages: Record<string, PageRecord>): Record<string, PageRecord> {
  return Object.fromEntries(
    Object.entries(CITIES)
      .filter(([p]) => pages[p])
      .map(([p, city]) => {
        const page = pages[p]!;
        return [
          p,
          {
            ...page,
            // a page copied again from live (content/wp/recaptured.json) is drawn from that copy, not the template
            id: p in recaptured ? page.id : `extra:${p}`,
            schema: [...page.schema, localBusinessSchema({ site: 'reno', path: p, placeName: city.name, description: page.description, areaType: 'Place' })],
          },
        ];
      }),
  );
}
