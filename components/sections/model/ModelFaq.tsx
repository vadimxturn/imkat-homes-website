// Questions: on the main site the plan's own first (cost, lot, fees, permit, changes), then the common ones
import CapturedHtml from '@/components/ui/CapturedHtml';
import FaqSection from '@/components/sections/shared/FaqSection';
import type { ModelSectionProps } from './context';
import type { ModelFaqSection } from '@/types/templates';

export default function ModelFaq({ section, ctx }: ModelSectionProps<ModelFaqSection>) {
  const own = section.own && ctx.extras?.faq;
  if (!section.own || !own) return <CapturedHtml html={ctx.polish(ctx.shared.faq)} name="model questions" />;
  return <FaqSection head={section.own} items={own} answer="paragraph" captured={ctx.shared.questions} t={ctx.t} href={ctx.href} polish={ctx.polish} />;
}
