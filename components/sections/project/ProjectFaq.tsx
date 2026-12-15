// Questions: on the main site the project's own first (cost, lot, fees, permit), then the common ones
import CapturedHtml from '@/components/ui/CapturedHtml';
import FaqSection from '@/components/sections/shared/FaqSection';
import type { ProjectSectionProps } from './context';
import type { ProjectFaqSection } from '@/types/templates';

export default function ProjectFaq({ section, ctx }: ProjectSectionProps<ProjectFaqSection>) {
  const own = section.own && ctx.extras?.faq;
  if (!section.own || !own) return <CapturedHtml html={ctx.polish(ctx.shared.faq)} name="project questions" />;
  return <FaqSection head={section.own} items={own} answer="paragraph" captured={ctx.shared.questions} t={(text) => ctx.t(text)} href={ctx.href} polish={ctx.polish} />;
}
