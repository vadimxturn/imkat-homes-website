// "Frequently Asked Questions About ADUs" (components/sections/shared/LiveFaq.tsx)
import LiveFaq, { type LiveFaqIds } from '@/components/sections/shared/LiveFaq';
import { getSite } from '@/lib/data/sites';
import type { EventSectionProps } from './context';

const IDS: LiveFaqIds = {
  section: '5e0cf1d',
  aside: 'b3b9e8d',
  card: '9f236c9',
  title: '7ebec75',
  text: 'bd049e4',
  contact: '81e6508',
  button: 'a18a684',
  list: 'de0fda8',
  accordion: '365753f',
  items: [
    ['5690', 'e21f3cf', '4b9e3d3'],
    ['5691', '2931cd7', 'f01fba2'],
    ['5692', '9aefb9d', '05290dc'],
    ['5693', '9f12c06', '87200a2'],
    ['5694', '3c17013', 'b9d5ec0'],
    ['5695', '2cce579', '85e9c5a'],
    ['5696', 'ec0f662', '94225f6'],
    ['5697', 'd0e1c05', '610a854'],
    ['5698', 'aa83113', '80920c4'],
  ],
};

export default function EventFaq({ e, c }: EventSectionProps) {
  return <LiveFaq ids={IDS} questions={e.site === 'reno' ? 'events-reno' : 'common'} site={getSite(e.site)} polish={(html) => c.polish(html, 0)} />;
}
