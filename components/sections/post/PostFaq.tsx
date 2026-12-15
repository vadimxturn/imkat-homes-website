// The post's own questions (posts without their own show the site's common questions, SharedFaq)
import FaqSection from '@/components/sections/shared/FaqSection';
import type { PostSectionProps } from './context';
import type { PostFaqSection } from '@/types/templates';

export default function PostFaq({ section, ctx }: PostSectionProps<PostFaqSection>) {
  return <FaqSection head={section} items={ctx.post.faq ?? []} answer="text-block" t={ctx.t} href={ctx.href} polish={ctx.polish} />;
}
