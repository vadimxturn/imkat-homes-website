// A model plan's page: the sections listed for its site in content/templates/model-page.json, in that order, filled
// with the plan's content (lib/data/models.ts). The root keeps WordPress's classes, which the page styles use.
import type { ComponentType } from 'react';
import { modelExtras } from '@/lib/buyerPages';
import { getModel } from '@/lib/data/models';
import { modelShared } from '@/lib/data/modelFragments';
import { getSite } from '@/lib/data/sites';
import { modelPageTemplate } from '@/lib/templates/modelPage';
import { fillTokens } from '@/lib/text/tokens';
import { siteHref } from '@/lib/render/links';
import { polishHtml } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import { fillReviews } from '@/lib/reviews';
import type { ModelSection } from '@/types/templates';
import type { ModelContext, ModelExtras, ModelSectionProps } from '@/components/sections/model/context';
import ModelHero from '@/components/sections/model/ModelHero';
import ModelOverview from '@/components/sections/model/ModelOverview';
import ModelStyles from '@/components/sections/model/ModelStyles';
import ModelBuy from '@/components/sections/model/ModelBuy';
import ModelShared from '@/components/sections/model/ModelShared';
import ModelRelated from '@/components/sections/model/ModelRelated';
import ModelFaq from '@/components/sections/model/ModelFaq';

type SectionComponent = ComponentType<ModelSectionProps<never>>;
const SECTIONS: Record<ModelSection['type'], SectionComponent> = {
  modelHero: ModelHero,
  modelOverview: ModelOverview,
  modelStyles: ModelStyles,
  modelBuy: ModelBuy,
  modelShared: ModelShared,
  modelRelated: ModelRelated,
  modelFaq: ModelFaq,
};

export default function ModelTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const model = getModel(path);
  if (!model) throw new Error(`ModelTemplate: no model at ${path}`);
  const site = getSite(model.site);
  const template = modelPageTemplate(model.site);
  const reno = model.site === 'reno';
  const extras = reno ? null : (modelExtras(path) as ModelExtras | null);
  const tokens = { quote: site.quoteHref, name: model.name, label: extras?.label ?? '' };
  const where = `content/templates/model-page.json (${path})`;
  const ctx: ModelContext = {
    model,
    site,
    shared: modelShared(template.sharedFrom!),
    extras,
    t: (text) => fillTokens(text, tokens, where),
    href: (href) => siteHref(site, fillTokens(href, tokens, where)),
    // captured pieces get what a captured page gets (lib/content.js): the Reno copy and reviews, then the page fixes.
    // The first four photos of the page (floor plan and styles) already load lazily, so nothing here loads at once.
    polish: (html) => polishHtml(reno ? fillReviews(renoCopy(html)) : html, { site: model.site, wpBase, reno, eager: 0 }),
  };
  return (
    <div className={model.rootClass} data-elementor-id="2347" data-elementor-post-type="elementor_library" data-elementor-type="single-post">
      {template.sections.map((section, i) => {
        const Section = SECTIONS[section.type] as ComponentType<ModelSectionProps<typeof section>>;
        return <Section key={`${section.type}-${i}`} section={section} ctx={ctx} />;
      })}
    </div>
  );
}
