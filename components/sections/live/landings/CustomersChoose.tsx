// Elementor section 1d682fe (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Counter, Heading, ProjectGrid, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CustomersChooseData } from './types';

const COUNTERS_IDS = [
  { counter: '0248f0e' },
  { counter: '2b08607' },
  { counter: '9c00d74' },
] as const;

export default function CustomersChoose({ s, c }: SectionProps<CustomersChooseData>) {
  return (
    <Box id="1d682fe" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="877c727" c={c}>
        <Heading id="624656e" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="7fbe41a" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <ProjectGrid id="87cab50" cls="elementor-widget__width-inherit" eager={3} d={s.projects} c={c} />
      <Box id="8e5771e" cls="e-grid e-con-full e-con e-child" c={c}>
        {s.counters.map((item, i) => {
          const id = COUNTERS_IDS[i]!;
          return (
            <Counter key={id.counter} id={id.counter} d={item.counter} c={c} />
          );
        })}
      </Box>
    </Box>
  );
}
