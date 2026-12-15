// The reviews wall: shared on the main site, each Reno page carries its own captured block
import CapturedHtml from '@/components/ui/CapturedHtml';
import type { ProjectSectionProps } from './context';
import type { ProjectReviewsSection } from '@/types/templates';

export default function ProjectReviews({ ctx }: ProjectSectionProps<ProjectReviewsSection>) {
  const html = ctx.project.reviewsHtml ?? ctx.shared.reviews;
  return html ? <CapturedHtml html={ctx.polish(html)} name={`reviews of ${ctx.project.path}`} /> : null;
}
