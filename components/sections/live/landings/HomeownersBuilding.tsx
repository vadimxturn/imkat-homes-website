// Elementor section 4341fdd (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HomeownersBuildingData } from './types';

const ITEMS_IDS = [
  { box: 'c9bc083', card: '5148f79' },
  { box: 'c1b5cbc', card: 'd16e558' },
  { box: '8d391ed', card: '12f9f09' },
  { box: '3b5aeb4', card: '7bac317' },
  { box: '8af4224', card: 'e2858ed' },
  { box: '0329239', card: '81d39a3' },
] as const;

export default function HomeownersBuilding({ s, c }: SectionProps<HomeownersBuildingData>) {
  return (
    <Box id="4341fdd" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="825a3f5" c={c}>
        <Text id="3153776" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="a382f82" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="4f728db" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="8902a99" cls="e-grid e-con-full e-con e-child" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
