// An office site's home page: the sections of content/templates/office-home-page.json, in that order, filled from
// lib/data/officeHomes.ts. The root keeps the main home page's WordPress classes, which its styles use.
import type { ComponentType } from 'react';
import { getOfficeHome } from '@/lib/data/officeHomes';
import { getSite } from '@/lib/data/sites';
import { officeHomePageTemplate } from '@/lib/templates/officeHomePage';
import { fillTokens } from '@/lib/text/tokens';
import { polishHtml } from '@/lib/render/polish';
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

// The first photos of a page load at once, the rest when the visitor gets near them (lib/images.js lazyImages)
const EAGER = 4;

export default function OfficeHomeTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const office = getOfficeHome(path);
  if (!office) throw new Error(`OfficeHomeTemplate: no office home page at ${path}`);
  const where = `content/templates/office-home-page.json (${path})`;
  const tokens = { quote: getSite('main').quoteHref };
  let eager = EAGER;
  const ctx: OfficeContext = {
    office,
    t: (text) => fillTokens(text, tokens, where),
    href: (href) => office.localize(`href="${href}"`).slice(6, -1),
    // sections render in page order, so the photo count runs down the page as on the captured page
    polish: (html) => {
      const out = polishHtml(html, { site: office.key, wpBase, reno: false, eager: Math.max(0, eager) });
      eager -= (out.match(/<img\b/g) ?? []).length;
      return out;
    },
  };
  return (
    <div className="elementor elementor-8" data-elementor-id="8" data-elementor-post-type="page" data-elementor-type="wp-page">
      {officeHomePageTemplate().sections.map((section, i) => {
        const Section = SECTIONS[section.type] as ComponentType<OfficeSectionProps<typeof section>>;
        return <Section key={`${section.type}-${i}`} section={section} ctx={ctx} />;
      })}
    </div>
  );
}
