// "Frequently Asked Questions About ADUs" (components/sections/shared/LiveFaq.tsx); Reno has its own questions, whose
// accordion has other ids
import LiveFaq, { type LiveFaqIds } from '@/components/sections/shared/LiveFaq';
import type { PackageSectionProps } from './context';

const IDS: LiveFaqIds = {
  section: '59fd6a2',
  aside: 'e073f5b',
  card: '9cf3d9d',
  title: '379798f',
  text: 'e43af29',
  contact: '9e4d599',
  button: '4118cee',
  list: '6e2d506',
  accordion: '61ada59',
  items: [
    ['1020', '7ca994b', '88bf984'],
    ['1021', '6552017', '4ac8dbd'],
    ['1022', 'b5461d6', '23bfce4'],
    ['1023', 'd1e903b', 'd4f14c6'],
    ['1024', '578672e', '951a6e5'],
    ['1025', '4fb0964', 'e077383'],
    ['1026', 'b5dc263', 'a1a8349'],
    ['1027', '4ac79f4', '8cee133'],
    ['1028', 'f5a654a', 'ab14e38'],
  ],
};
const RENO_IDS: LiveFaqIds = {
  ...IDS,
  accordion: '6e3fdff',
  items: [
    ['1150', '4367726', 'da3291f'],
    ['1151', 'ab04a68', 'cc09eff'],
    ['1152', 'e4e05bb', '1a9a2c9'],
    ['1153', '57ea10b', '84a15d5'],
    ['1154', 'e079272', '2b92736'],
    ['1155', 'ec0c252', '6d5b4a4'],
    ['1156', '0d5f073', '7975703'],
    ['1157', 'd68e4a4', '7b07474'],
    ['1158', '6d4d981', '550a93c'],
  ],
};

export default function PackageFaq({ pkg, site, polish }: PackageSectionProps) {
  const reno = pkg.site === 'reno';
  return <LiveFaq ids={reno ? RENO_IDS : IDS} questions={reno ? 'reno' : 'packages'} site={site} newTab={false} polish={polish} />;
}
