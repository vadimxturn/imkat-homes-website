// The common questions: the live block, or on the Reno pages not copied again from live the site's own design
import LiveFaq, { type LiveFaqIds } from '@/components/sections/shared/LiveFaq';
import CommonFaq from '@/components/sections/shared/CommonFaq';
import type { ProjectSectionProps } from './context';
import type { ProjectFaqSection } from '@/types/templates';

const IDS: LiveFaqIds = {
  section: '769179d',
  aside: 'e7c1998',
  card: 'f4a2a31',
  title: '5f5012a',
  text: '9a3b831',
  contact: '8d82866',
  button: 'e015b3e',
  list: '5cce95e',
  accordion: '98fb2a3',
  items: [
    ['1600', 'b18b911', '4f23888'],
    ['1601', '005bafb', 'ba0d01e'],
    ['1602', '2d0f4ef', 'b600c18'],
    ['1603', '6370433', '1f9b835'],
    ['1604', 'c175a37', 'ddcf708'],
    ['1605', '49f2c43', 'e1ffb4f'],
    ['1606', '03bb5aa', 'd5b24a6'],
    ['1607', '9be1345', 'b91571e'],
    ['1608', '6bd7c35', '630bfcd'],
  ],
};

export default function ProjectFaq({ section, ctx }: ProjectSectionProps<ProjectFaqSection>) {
  return ctx.project.live ? <LiveFaq ids={IDS} questions={section.questions} site={ctx.site} polish={ctx.polish} /> : <CommonFaq ids={IDS.items.map(([, , text]) => text)} head={section.head!} questions={section.questions} site={ctx.site} t={ctx.t} href={ctx.href} polish={ctx.polish} />;
}
