// Elementor section 75f525d5 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ProudlyServingSacramentoData } from './types';

const ITEMS_IDS = [
  { box: '7c0b53e9', list: '4434b7d7' },
  { box: '57704d3f', list: '6a9457b2' },
  { box: '2b1f00bb', list: '39d654b0' },
  { box: '767a93e1', list: '3659af44' },
  { box: '7529e402', list: '31b6840e' },
] as const;

const ITEMS_2_IDS = [
  { box: '16d87d9b', list: '46e0680f' },
  { box: '4aa23af', list: '75d09143' },
  { box: '1797918f', list: 'aa73c94' },
] as const;

export default function ProudlyServingSacramento({ s, c }: SectionProps<ProudlyServingSacramentoData>) {
  return (
    <Box id="75f525d5" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="58eb4043" c={c}>
        <Text id="66d7be8" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="376fa0d5" cls="elementor-widget-mobile__width-initial" d={s.title} c={c} />
        <Text id="5b7e530c" cls="elementor-widget-mobile__width-initial" d={s.text} c={c} />
      </Box>
      <Box id="262cdb4d" c={c}>
        <Image id="662be9b5" d={s.photo} c={c} />
      </Box>
      <Box id="4efe15b7" cls="e-grid e-con-full e-con e-child" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
              <IconList id={id.list} cls="elementor-align-center elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
            </Box>
          );
        })}
      </Box>
      <Box id="50aad732" cls="e-grid e-con-full e-con e-child" c={c}>
        {s.items2.map((item, i) => {
          const id = ITEMS_2_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
              <IconList id={id.list} cls="elementor-align-center elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
