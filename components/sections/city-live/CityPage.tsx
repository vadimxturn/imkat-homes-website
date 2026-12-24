// A city page or city list as on https://imkatconstruction.com: the Elementor root of its live layout, then the
// layout's sections in order (components/sections/city-live/l<layout>/), each drawn from the page's data
// (lib/data/cityPages.ts). Every widget gets the fixes the site gives every page body (CityPageContext).
import type { ComponentType } from 'react';
import { sectionsOf } from '@/lib/data/cityPages';
import { getSite, withSiteRating } from '@/lib/data/sites';
import { polishHtml } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import { fillReviews } from '@/lib/reviews';
import { officeLinks, officeLocalizer, officeOf } from '@/lib/localSites';
import { newCityPath, regionCity } from '@/lib/regions.mjs';
import type { CityPage as CityPageData } from '@/types/cityPage';
import type { CityPageContext } from './context';
import { SECTIONS } from './layouts';

export default function CityPage({ page, wpBase }: { page: CityPageData; wpBase: string }) {
  const reno = page.path.startsWith('/reno/');
  const site = getSite(reno ? 'reno' : 'main');
  // as for every page of its kind (lib/content.js): a city copied from a live office site links to our pages, a Reno
  // page gets the Nevada copy and the reviews slot
  const office = officeOf(page.copiedFrom);
  const base = (html: string) => (reno ? fillReviews(renoCopy(html)) : office ? officeLinks(html, office) : html);
  // a city page on an office site (lib/regions.mjs): the office's phone number and links
  const local = officeLocalizer(regionCity(newCityPath(page.path) || '')?.office || '');
  const own = (html: string) => (local ? local.localize(base(html)) : base(html));
  const c: CityPageContext = {
    polish: (html, eager) => polishHtml(own(html), { site: site.id, wpBase, reno, eager }),
    rating: (figure, label) => withSiteRating(site, figure, label),
    reviews: (slot) => slot,
    classOf: (id) => page.classes?.[id],
  };
  const location = page.root.type === 'archive' ? 'archive' : 'single';
  const sections = SECTIONS[page.layout];
  const data = page.sections as unknown as Record<string, unknown>;
  return (
    <div
      className={`elementor elementor-${page.layout} elementor-location-${location}${page.root.post ? ` ${page.root.post}` : ''}`}
      data-elementor-id={page.layout}
      data-elementor-post-type="elementor_library"
      data-elementor-type={page.root.type}
    >
      {sectionsOf(page.layout).map((name) => {
        const Section = sections[name] as ComponentType<{ s: unknown; c: CityPageContext }> | undefined;
        if (!Section) throw new Error(`components/sections/city-live/layouts.ts: no component for section "${name}" of layout ${page.layout}`);
        return <Section key={name} s={data[name]} c={c} />;
      })}
    </div>
  );
}
