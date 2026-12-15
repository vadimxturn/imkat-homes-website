// Other plans: on the main site the closest plans (lib/buyerPages.js), on Reno the cards WordPress showed
import CapturedHtml from '@/components/ui/CapturedHtml';
import { withRelatedCards } from '@/lib/buyerPages';
import type { ModelSectionProps } from './context';
import type { ModelRelatedSection } from '@/types/templates';

export default function ModelRelated({ ctx }: ModelSectionProps<ModelRelatedSection>) {
  const html = ctx.extras ? withRelatedCards(ctx.model.relatedHtml, ctx.extras.related) : ctx.model.relatedHtml;
  return <CapturedHtml html={ctx.polish(html)} name={`related plans of ${ctx.model.path}`} />;
}
