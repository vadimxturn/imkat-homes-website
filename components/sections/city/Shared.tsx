// Sections every city page shares word for word: the reviews wall and the common questions
import CapturedHtml from '@/components/ui/CapturedHtml';
import { sharedPieces } from '@/lib/data/cityFragments';
import type { FaqSection, ReviewsSection } from '@/types/templates';
import type { SectionProps } from './context';

export function Reviews({ ctx: { polish } }: SectionProps<ReviewsSection>) {
  return <CapturedHtml html={polish(sharedPieces().reviews)} name="reviews" />;
}

export function Faq({ ctx: { polish } }: SectionProps<FaqSection>) {
  return <CapturedHtml html={polish(sharedPieces().faq)} name="questions" />;
}
