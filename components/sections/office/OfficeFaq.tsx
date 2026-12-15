// The office's questions, under its own title and intro
import FaqSection from '@/components/sections/shared/FaqSection';
import type { OfficeSectionProps } from './context';
import type { OfficeFaqSection } from '@/types/templates';

export default function OfficeFaq({ section, ctx }: OfficeSectionProps<OfficeFaqSection>) {
  const { office } = ctx;
  // the office's title and intro are its own words, not template text with {tokens}
  const own = new Set([office.faqHead.title, office.faqHead.text]);
  const t = (text: string) => (own.has(text) ? text : ctx.t(text));
  return (
    <FaqSection
      head={{ eyebrow: section.eyebrow, title: office.faqHead.title, text: office.faqHead.text, help: section.help }}
      items={office.faq.map((item) => ({ question: item.q, answerHtml: office.localize(item.a) }))}
      answer="html"
      t={t}
      href={ctx.href}
      polish={ctx.polish}
    />
  );
}
