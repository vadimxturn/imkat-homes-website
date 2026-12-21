// "Homeowners Love Building With IMKAT." (components/sections/shared/LiveReviews.tsx)
import LiveReviews from '@/components/sections/shared/LiveReviews';
import type { ProjectSectionProps } from './context';
import type { ProjectReviewsSection } from '@/types/templates';

const IDS = { section: '1b1e03d', widget: '160203d' };

export default function ProjectReviews({ ctx }: ProjectSectionProps<ProjectReviewsSection>) {
  return <LiveReviews ids={IDS} site={ctx.site.id} polish={ctx.polish} />;
}
