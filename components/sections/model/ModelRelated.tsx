// Other plans: on the main site the closest plans (lib/buyerPages.js), on Reno the ones WordPress showed
import { Container, Widget } from '@/components/elementor/Elementor';
import { modelCard } from '@/lib/data/modelCards';
import { modelRowInner } from '@/lib/render/modelParts';
import type { ModelSectionProps } from './context';
import type { ModelRelatedSection } from '@/types/templates';

export default function ModelRelated({ ctx }: ModelSectionProps<ModelRelatedSection>) {
  const cards = ctx.extras ? ctx.extras.related.map(modelCard) : ctx.model.related;
  return (
    <Container id="2c57f2b" level="parent">
      <Widget id="29b06f9" type="shortcode" html={ctx.polish(modelRowInner(cards))} />
    </Container>
  );
}
