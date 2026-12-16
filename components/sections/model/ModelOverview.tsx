// The floor plan, what the plan is like, and its features (size, rooms, closets)
import { Container, Heading, Widget } from '@/components/elementor/Elementor';
import { floorPlanImg } from '@/lib/render/modelParts';
import { InlineList } from './ModelHero';
import { AREA, BATH, BED, CLOSET } from './icons';
import type { ModelSectionProps } from './context';
import type { ModelOverviewSection } from '@/types/templates';

export default function ModelOverview({ section, ctx }: ModelSectionProps<ModelOverviewSection>) {
  const { facts } = ctx.model;
  return (
    <Container id="e9a0745" layout="boxed" level="parent">
      <Widget id="9bf748b" type="image" html={ctx.polish(floorPlanImg(ctx.model.floorPlan))} />
      <Heading id="c45db15" level="h3">
        {ctx.t(section.title)}
      </Heading>
      <Widget id="4b2f7f9" type="text-editor" html={ctx.polish(ctx.model.introHtml)} />
      <Container id="89e14c2">
        <Heading id="2db5a60" level="h3">
          {ctx.t(section.featuresTitle)}
        </Heading>
        <Container id="a3c3993">
          <InlineList
            id="7012723"
            extra={['elementor-icon-list--layout-inline', 'elementor-align-center', 'elementor-widget__width-inherit', 'single-model-feature', 'elementor-list-item-link-full_width']}
            items={[
              [AREA, facts.area],
              [BED, facts.bedrooms],
              [BATH, facts.bathrooms],
              [CLOSET, facts.closets],
            ]}
          />
        </Container>
      </Container>
    </Container>
  );
}
