// A city ad landing page: the sections of content/templates/landing-page.json, in that order, filled with the city's
// entry in content/landing/city-pages.json. The root keeps WordPress's classes: the page stylesheet is scoped to them.
import type { ComponentType } from 'react';
import { liveContext } from '@/components/sections/live/liveContext';
import { landingClasses } from '@/lib/data/landingBlocks';
import { getLanding } from '@/lib/data/landings';
import { getSite } from '@/lib/data/sites';
import { landingPageTemplate } from '@/lib/templates/landingPage';
import { fillTokens } from '@/lib/text/tokens';
import { siteHref } from '@/lib/render/links';
import { homeReviews } from '@/lib/reviews';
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

export default function LandingTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const entry = getLanding(path);
  if (!entry) throw new Error(`LandingTemplate: no landing page at ${path}`);
  const site = getSite('main');
  const template = landingPageTemplate();
  const where = `content/templates/landing-page.json (${path})`;
  const base = { city: entry.city, quote: site.quoteHref };
  const line: LandingContext['line'] = (name) => fillTokens(entry.lines[name] ?? template.lines[name], base, `${where} line ${name}`);
  const tokens = { ...base, team: line('team'), family: line('family'), localTeam: line('localTeam'), projectsText: line('projectsText'), areasTitle: line('areasTitle'), areasText: line('areasText') };
  const live = liveContext({ classes: landingClasses(entry) }, site, { site: 'main', wpBase, reno: false });
  const ctx: LandingContext = {
    entry,
    line,
    t: (text) => fillTokens(text, tokens, where),
    href: (href) => siteHref(site, fillTokens(href, tokens, where)),
    live: { ...live, reviews: () => `<div class="elementor-shortcode">${homeReviews()}</div>` },
    polish: (html) => live.polish(html, 0),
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
