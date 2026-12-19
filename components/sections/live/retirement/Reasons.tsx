// Elementor section b0e2e8d (ADUs for retirement). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ReasonsData } from './types';

const ITEMS_IDS = [
  { box: 'c0733a1', title: 'efed6b8', text: '895a287' },
  { box: '947eb6e', title: 'f0cbf93', text: 'd0c5496' },
  { box: '55e37a5', title: 'dd7dd24', text: '32f1d77' },
  { box: '103c8ca', title: '5543166', text: '9bebd3b' },
] as const;

export default function Reasons({ s, c }: SectionProps<ReasonsData>) {
  return (
    <Box id="b0e2e8d" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="98006d4" settings='{"background_background":"classic"}' c={c}>
        <Box id="6535b04" c={c}>
          <Text id="86e6001" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="9a142cc" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="5222221" cls="elementor-widget__width-initial" d={s.text} c={c} />
          <Box id="4feda72" c={c}>
            <Box id="94ac961" cls="e-grid e-con-full e-con e-child" c={c}>
              {s.items.map((item, i) => {
                const id = ITEMS_IDS[i]!;
                return (
                  <Box key={id.box} id={id.box} c={c}>
                    <Heading id={id.title} d={item.title} c={c} />
                    <Text id={id.text} cls="elementor-widget__width-initial" d={item.text} c={c} />
                  </Box>
                );
              })}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
