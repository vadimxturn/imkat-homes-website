// The common questions: the live block, or on the Reno pages not copied again from live the site's own design
import CommonFaq from '@/components/sections/shared/CommonFaq';
import LiveFaq, { type LiveFaqIds } from '@/components/sections/shared/LiveFaq';
import FaqSection from '@/components/sections/shared/FaqSection';
import { getFaq } from '@/lib/data/faq';
import type { ModelSectionProps } from './context';
import type { ModelFaqSection } from '@/types/templates';

const IDS: LiveFaqIds = {
  section: 'b2773e6',
  aside: 'e1b1071',
  card: 'bdcd39a',
  title: 'd3d96e0',
  text: 'ddbd1b8',
  contact: '6edf6eb',
  button: 'c6be825',
  list: 'a7b0606',
  accordion: '79e22af',
  items: [
    ['1270', 'ba2293d', '33b47de'],
    ['1271', 'fcc58af', '1e8edf6'],
    ['1272', '863400b', 'e1bc70e'],
    ['1273', 'cd4c078', 'd72b962'],
    ['1274', '0fdb8a1', '9cdaa73'],
    ['1275', 'e1832f6', '5dc1dc4'],
    ['1276', 'e28650b', 'eb5ddc9'],
    ['1277', '8493c6f', 'a7318c1'],
    ['1278', 'e4ab758', '5946653'],
  ],
};
// the Reno layout's own ids of the nine answers
const RENO_ANSWERS = ['de0826d', '3c9c8fa', '47f1702', '413fb75', 'faece06', '6667a7a', 'da2cf68', '8feaa0f', '7de058e'];

export default function ModelFaq({ section, ctx }: ModelSectionProps<ModelFaqSection>) {
  // the client's design: the plan's own questions (cost, lot, fees, permit, changes), then the common ones
  if (section.own && ctx.extras) {
    const own = ctx.extras.faq.map((q) => ({ question: q.question, answerHtml: `<p>${q.answerHtml}</p>` }));
    const common = getFaq(section.questions, ctx.site).questions.map((q) => ({ question: q.question, answerHtml: q.answer }));
    return <FaqSection head={section.own} items={[...own, ...common]} answer="html" t={ctx.t} href={ctx.href} polish={ctx.polish} />;
  }
  if (ctx.model.live) return <LiveFaq ids={IDS} questions={section.questions} site={ctx.site} polish={ctx.polish} />;
  return <CommonFaq ids={RENO_ANSWERS} head={section.head!} questions={section.questions} site={ctx.site} t={ctx.t} href={ctx.href} polish={ctx.polish} />;
}
