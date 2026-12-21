// Elementor section 700738b (ADU financing). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CouldPayFinancingData } from './types';

export default function CouldPayFinancing({ s, c }: SectionProps<CouldPayFinancingData>) {
  return (
    <Box id="700738b" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="1b23262" c={c}>
        <Text id="1c9f25a" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="fae965f" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title} c={c} />
        <Heading id="34b6228" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title2} c={c} />
        <Text id="ba6490b" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="1ebe8e8" c={c}>
        <Box id="b02973c" c={c}>
          <Box id="de45154" c={c}>
            <Heading id="31f1d59" d={s.title3} c={c} />
          </Box>
          <Box id="c93b63f" c={c}>
            <Heading id="b0d2951" d={s.title4} c={c} />
            <Text id="7f2ecdf" d={s.text2} c={c} />
            <IconList id="c44cb46" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          </Box>
        </Box>
        <Box id="a6c301f" settings='{"background_background":"classic"}' c={c}>
          <Box id="ffb687d" c={c}>
            <Image id="cf49e00" d={s.photo} c={c} />
          </Box>
          <Box id="85a418b" c={c}>
            <Heading id="1456556" d={s.title5} c={c} />
            <Text id="e6586ae" d={s.text3} c={c} />
            <IconList id="4c3f7d7" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list2} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="450d597" c={c}>
        <Heading id="ddf87eb" d={s.title6} c={c} />
      </Box>
    </Box>
  );
}
