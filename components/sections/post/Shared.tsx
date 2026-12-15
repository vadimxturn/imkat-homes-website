// Blocks every post of a site shows as captured (lib/data/postFragments.ts)
import CapturedHtml from '@/components/ui/CapturedHtml';
import type { PostSectionProps } from './context';
import type { SharedSection } from '@/types/templates';

export function SharedReviews({ ctx }: PostSectionProps<SharedSection>) {
  return <CapturedHtml html={ctx.polish(ctx.shared.reviews)} name="post reviews" />;
}

export function SharedFaq({ ctx }: PostSectionProps<SharedSection>) {
  return <CapturedHtml html={ctx.polish(ctx.shared.faq)} name="post questions" />;
}
