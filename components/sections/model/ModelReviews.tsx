// "Homeowners Love Building With IMKAT." (components/sections/shared/LiveReviews.tsx)
import LiveReviews from '@/components/sections/shared/LiveReviews';
import type { ModelSectionProps } from './context';
import type { ModelReviewsSection } from '@/types/templates';

const IDS = { section: '6e55bf7', widget: '2fb8a16' };

export default function ModelReviews({ ctx }: ModelSectionProps<ModelReviewsSection>) {
  return <LiveReviews ids={IDS} site={ctx.site.id} polish={ctx.polish} />;
}
