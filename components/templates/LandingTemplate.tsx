// A city ad landing page: the sections of content/templates/landing-page.json, in that order, filled with the city's
// entry in content/landing/city-pages.json. The root keeps WordPress's classes: the page stylesheet is scoped to them.
import type { ComponentType } from 'react';
import { getLanding } from '@/lib/data/landings';
import { getSite } from '@/lib/data/sites';
import { landingPageTemplate } from '@/lib/templates/landingPage';
import { fillTokens } from '@/lib/text/tokens';
import { siteHref } from '@/lib/render/links';
import { polishHtml } from '@/lib/render/polish';
import type { LandingSection } from '@/types/templates';
import type { LandingContext, LandingSectionProps } from '@/components/sections/landing/context';
import LandingHero from '@/components/sections/landing/LandingHero';
import LandingAreas from '@/components/sections/landing/LandingAreas';
import LandingBlock from '@/components/sections/landing/LandingBlock';

type SectionComponent = ComponentType<LandingSectionProps<never>>;
const SECTIONS: Record<LandingSection['type'], SectionComponent> = {
  landingHero: LandingHero,
  landingAreas: LandingAreas,
  landingBlock: LandingBlock,
};

// The first photos of a page load at once, the rest when the visitor gets near them (lib/images.js lazyImages)
const EAGER = 4;

export default function LandingTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const entry = getLanding(path);
  if (!entry) throw new Error(`LandingTemplate: no landing page at ${path}`);
  const site = getSite('main');
  const template = landingPageTemplate();
  const where = `content/templates/landing-page.json (${path})`;
  const base = { city: entry.city, quote: site.quoteHref };
  const line: LandingContext['line'] = (name) => fillTokens(entry.lines[name] ?? template.lines[name], base, `${where} line ${name}`);
  const tokens = { ...base, team: line('team'), family: line('family'), localTeam: line('localTeam'), projectsText: line('projectsText'), areasTitle: line('areasTitle'), areasText: line('areasText') };
  let eager = EAGER;
  const ctx: LandingContext = {
    entry,
    line,
    t: (text) => fillTokens(text, tokens, where),
    href: (href) => siteHref(site, fillTokens(href, tokens, where)),
    // sections render in page order, so the photo count runs down the page as on the captured page
    polish: (html) => {
      const out = polishHtml(html, { site: 'main', wpBase, reno: false, eager: Math.max(0, eager) });
      eager -= (out.match(/<img\b/g) ?? []).length;
      return out;
    },
  };
  return (
    <div className={`elementor elementor-${entry.postId}`} data-elementor-id={entry.postId} data-elementor-post-type="page" data-elementor-type="wp-page">
      {template.sections.map((section, i) => {
        const Section = SECTIONS[section.type] as ComponentType<LandingSectionProps<typeof section>>;
        return <Section key={`${section.type}-${i}`} section={section} ctx={ctx} />;
      })}
    </div>
  );
}
