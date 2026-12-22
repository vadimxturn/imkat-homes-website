// A common set of questions (content/faq/) in the site's own questions design (FaqSection)
import FaqSection from './FaqSection';
import { getFaq, type FaqName } from '@/lib/data/faq';
import type { SiteSettings } from '@/types/site';
import type { FaqHead } from '@/types/templates';

interface Props {
  head: FaqHead;
  questions: FaqName;
  /** Elementor ids of the answers, in order: the page styles set their font by id (a question added later takes the last) */
  ids: string[];
  site: SiteSettings;
  t: (text: string) => string;
  href: (href: string) => string;
  polish: (html: string) => string;
}

export default function CommonFaq({ questions, ids, site, ...props }: Props) {
  const items = getFaq(questions, site).questions.map((q, i) => ({ question: q.question, answerHtml: `<div class="elementor-element elementor-element-${ids[i] ?? ids.at(-1)} elementor-widget elementor-widget-text-editor">${q.answer}</div>` }));
  return <FaqSection items={items} answer="html" {...props} />;
}
