// An office site's home page: the sections of content/templates/office-home-page.json, in that order, filled from
// lib/data/officeHomes.ts. The root keeps the main home page's WordPress classes, which its styles use.
import type { ComponentType } from 'react';
import { liveContext } from '@/components/sections/live/liveContext';
import { getOfficeHome } from '@/lib/data/officeHomes';
import { getSite } from '@/lib/data/sites';
import { officeHomePageTemplate } from '@/lib/templates/officeHomePage';
import { fillTokens } from '@/lib/text/tokens';
import type { OfficeHomeSection } from '@/types/templates';
import type { OfficeContext, OfficeSectionProps } from '@/components/sections/office/context';
import OfficeBlock from '@/components/sections/office/OfficeBlock';
import OfficeOffer from '@/components/sections/office/OfficeOffer';
import OfficeAreas from '@/components/sections/office/OfficeAreas';
import OfficeFaq from '@/components/sections/office/OfficeFaq';

type SectionComponent = ComponentType<OfficeSectionProps<never>>;
const SECTIONS: Record<OfficeHomeSection['type'], SectionComponent> = {
  officeBlock: OfficeBlock,
  officeOffer: OfficeOffer,
  officeAreas: OfficeAreas,
  officeFaq: OfficeFaq,
};

export default function OfficeHomeTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const office = getOfficeHome(path);
  if (!office) throw new Error(`OfficeHomeTemplate: no office home page at ${path}`);
  const where = `content/templates/office-home-page.json (${path})`;
  const tokens = { quote: getSite('main').quoteHref };
  const live = liveContext(office.page, getSite('main'), { site: office.key, wpBase, reno: false }, office.localize);
  const ctx: OfficeContext = {
    office,
    t: (text) => fillTokens(text, tokens, where),
    href: (href) => office.localize(`href="${href}"`).slice(6, -1),
    live,
    polish: (html) => live.polish(html, 0),
  };
  const { root } = office.page;
  return (
    <div className={root.cls} data-elementor-id={root.id} data-elementor-post-type={root.postType} data-elementor-type={root.type}>
      {officeHomePageTemplate().sections.map((section, i) => {
        const Section = SECTIONS[section.type] as ComponentType<OfficeSectionProps<typeof section>>;
        return <Section key={`${section.type}-${i}`} section={section} ctx={ctx} />;
      })}
    </div>
  );
}
