// A model plan's page: the sections listed for its site in content/templates/model-page.json, in that order, filled
// with the plan's content (lib/data/models.ts). The root keeps WordPress's classes, which the page styles use.
import type { ComponentType } from 'react';
import { modelExtras } from '@/lib/buyerPages';
import { isClientDesign } from '@/lib/clientDesign';
import { getModel } from '@/lib/data/models';
import { getSite } from '@/lib/data/sites';
import { modelPageTemplate } from '@/lib/templates/modelPage';
import { fillTokens } from '@/lib/text/tokens';
import { siteHref } from '@/lib/render/links';
import { polishHtml } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import type { ModelSection } from '@/types/templates';
import type { ModelContext, ModelExtras, ModelSectionProps } from '@/components/sections/model/context';
import ModelHero from '@/components/sections/model/ModelHero';
import ModelOverview from '@/components/sections/model/ModelOverview';
import ModelStyles from '@/components/sections/model/ModelStyles';
import ModelDesigner from '@/components/sections/model/ModelDesigner';
import ModelResources from '@/components/sections/model/ModelResources';
import ModelReviews from '@/components/sections/model/ModelReviews';
import ModelCta from '@/components/sections/model/ModelCta';
import ModelBuy from '@/components/sections/model/ModelBuy';
import ModelRelated from '@/components/sections/model/ModelRelated';
import ModelFaq from '@/components/sections/model/ModelFaq';
import HeroPhoto from '@/components/sections/shared/HeroPhoto';

type SectionComponent = ComponentType<ModelSectionProps<never>>;
const SECTIONS: Record<ModelSection['type'], SectionComponent> = {
  modelHero: ModelHero,
  modelOverview: ModelOverview,
  modelStyles: ModelStyles,
  modelDesigner: ModelDesigner,
  modelResources: ModelResources,
  modelReviews: ModelReviews,
  modelCta: ModelCta,
  modelBuy: ModelBuy,
  modelRelated: ModelRelated,
  modelFaq: ModelFaq,
};

export default function ModelTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const model = getModel(path);
  if (!model) throw new Error(`ModelTemplate: no model at ${path}`);
  const site = getSite(model.site);
  const template = modelPageTemplate(model.site);
  const reno = model.site === 'reno';
  // the client's design: cost, closest plans and the plan's own questions (lib/buyerPages.js)
  const extras = !reno && isClientDesign(path) ? (modelExtras(path) as ModelExtras | null) : null;
  const tokens = { quote: site.quoteHref, name: model.name, label: extras?.label ?? '' };
  const where = `content/templates/model-page.json (${path})`;
  const ctx: ModelContext = {
    model,
    site,
    extras,
    t: (text) => fillTokens(text, tokens, where),
    href: (href) => siteHref(site, fillTokens(href, tokens, where)),
    // captured pieces get what a captured page gets (lib/content.js): the Reno copy, then the page fixes.
    // The first four photos of the page (floor plan and styles) already load lazily, so nothing here loads at once.
    polish: (html) => polishHtml(reno ? renoCopy(html) : html, { site: model.site, wpBase, reno, eager: 0 }),
  };
  return (
    <>
      {model.heroPhoto && <HeroPhoto layout="2347" container="254ff5d" src={model.heroPhoto} />}
      <div className={model.rootClass} data-elementor-id="2347" data-elementor-post-type="elementor_library" data-elementor-type="single-post">
        {template.sections.map((section, i) => {
          const Section = SECTIONS[section.type] as ComponentType<ModelSectionProps<typeof section>>;
          return <Section key={`${section.type}-${i}`} section={section} ctx={ctx} />;
        })}
      </div>
    </>
  );
}
