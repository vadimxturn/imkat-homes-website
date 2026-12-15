// Structured data (schema.org) for a page about one place we build in.
import { getSite, SITE_URL } from '@/lib/data/sites';
import type { SiteId } from '@/types/content';

interface PlaceSchema {
  site: SiteId;
  path: string;
  /** "Auburn" */
  placeName: string;
  description: string;
  /** "City" for a city, "Place" for an area that may be a county or a town */
  areaType: 'City' | 'Place';
}

export function localBusinessSchema({ site: id, path, placeName, description, areaType }: PlaceSchema): string {
  const site = getSite(id);
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: site.name,
    url: SITE_URL + path,
    telephone: site.phone.schema,
    areaServed: { '@type': areaType, name: `${placeName}, ${site.state.code}` },
    description,
  });
}
