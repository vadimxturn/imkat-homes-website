// Other plans: the ones WordPress showed, or on the client's pages the closest plans (lib/buyerPages.js)
import { Container, Widget } from '@/components/elementor/Elementor';
import { modelRowInner } from '@/lib/render/modelParts';
import { modelCard } from '@/lib/buyerPages';
import type { ModelSectionProps } from './context';
import type { ModelRelatedSection } from '@/types/templates';

export default function ModelRelated({ ctx }: ModelSectionProps<ModelRelatedSection>) {
  return (
    <Container id="2c57f2b" level="parent">
      <Widget id="29b06f9" type="shortcode" html={ctx.polish(modelRowInner(ctx.extras ? ctx.extras.related.map(modelCard) : ctx.model.related))} />
    </Container>
  );
}
