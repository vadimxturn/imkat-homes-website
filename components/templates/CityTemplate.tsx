// A city page: the sections listed for its site in content/templates/city-page.json, in that order, filled with the
// city's content (lib/data/cities.ts). Adding, removing or reordering sections is a change to that file only.
import type { ComponentType } from 'react';
import { getCity } from '@/lib/data/cities';
import { getCityPage } from '@/lib/data/cityPages';
import { isClientDesign } from '@/lib/clientDesign';
import CityPage from '@/components/sections/city-live/CityPage';
import { getSite } from '@/lib/data/sites';
import { cityPageTemplate } from '@/lib/templates/cityPage';
import { fillTokens } from '@/lib/text/tokens';
import { siteHref, siteLinks } from '@/lib/render/links';
import { polishHtml } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import { officeLocalizer } from '@/lib/localSites';
import { newCityPath, regionCity } from '@/lib/regions.mjs';
import { arizonaCopy } from '@/lib/text/arizona.mjs';
import type { CitySection } from '@/types/templates';
import type { CityContext, SectionProps } from '@/components/sections/city/context';
import Hero from '@/components/sections/city/Hero';
import Team from '@/components/sections/city/Team';
import Options from '@/components/sections/city/Options';
import Models from '@/components/sections/city/Models';
import Cost from '@/components/sections/city/Cost';
import Rules from '@/components/sections/city/Rules';
import LocalRules from '@/components/sections/city/LocalRules';
import Process from '@/components/sections/city/Process';
import Projects from '@/components/sections/city/Projects';
import Reasons from '@/components/sections/city/Reasons';
import { Faq, Reviews } from '@/components/sections/city/Shared';
import Nearby from '@/components/sections/city/Nearby';
import Cta from '@/components/sections/city/Cta';

type SectionComponent = ComponentType<SectionProps<never>>;
const SECTIONS: Record<CitySection['type'], SectionComponent> = {
  hero: Hero,
  team: Team,
  options: Options,
  models: Models,
  cost: Cost,
  rules: Rules,
  localRules: LocalRules,
  process: Process,
  projects: Projects,
  reasons: Reasons,
  reviews: Reviews,
  faq: Faq,
  nearby: Nearby,
  cta: Cta,
};

export default function CityTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  // the city pages and lists of the live site: its layouts, from the data of each page (content/city-pages/)
  // (not for the client's own design, content/client-design.json: his template below)
  const live = !isClientDesign(path) && getCityPage(path);
  if (live) return <CityPage page={live} wpBase={wpBase} />;
  // the client's city pages, and those that are not on the live site: the December template
  const city = getCity(path);
  if (!city) throw new Error(`CityTemplate: no city page at ${path}`);
  // a city page on an office site (lib/regions.mjs): the office's phone number and links
  const local = officeLocalizer(regionCity(newCityPath(path) || '')?.office || '');
  const own = getSite(city.site);
  const site = local ? { ...own, phone: { display: local.site.phone, e164: `+1${local.site.tel}`, schema: `+1-${local.site.tel.slice(0, 3)}-${local.site.tel.slice(3, 6)}-${local.site.tel.slice(6)}` } } : own;
  const tokens = {
    city: city.name,
    county: city.county,
    place: city.place,
    cityPlace: city.cityPlace,
    region: city.region,
    state: site.state.name,
    stateCode: site.state.code,
    quote: site.quoteHref,
  };
  const where = `content/templates/city-page.json (${path})`;
  const reno = city.site === 'reno';
  const ctx: CityContext = {
    city,
    site,
    t: (text) => fillTokens(text, tokens, where),
    href: (href) => siteHref(site, fillTokens(href, tokens, where)),
    polish: (html) => {
      const out = polishHtml(siteLinks(site, reno ? renoCopy(html) : html), { site: city.site, wpBase, reno, eager: 0 });
      return local ? local.localize(out) : city.state === 'AZ' ? arizonaCopy(out) : out;
    },
  };
  return (
    <div className="elementor elementor-location-single imk-svc imk-city" data-imk-custom="1">
      {cityPageTemplate(city.state === 'AZ' ? 'phoenix' : city.site).sections.map((section, i) => {
        const Section = SECTIONS[section.type] as ComponentType<SectionProps<typeof section>>;
        return <Section key={`${section.type}-${i}`} section={section} ctx={ctx} />;
      })}
    </div>
  );
}
