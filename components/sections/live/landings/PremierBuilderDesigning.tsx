// Elementor section 31ebfa2 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PremierBuilderDesigningData } from './types';

export default function PremierBuilderDesigning({ s, c }: SectionProps<PremierBuilderDesigningData>) {
  return (
    <Box id="31ebfa2" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="e3e6a22" c={c}>
        <Image id="d65ba70" d={s.photo} c={c} />
        <Text id="c8c3263" d={s.eyebrow} c={c} />
        <IconList id="a61818c" cls="elementor-icon-list--layout-inline elementor-align-start elementor-list-item-link-full_width" d={s.list} c={c} />
      </Box>
      <Box id="82a94d7" cls="e-grid e-con-full e-con e-child" c={c}>
        <IconList id="42ba3ad" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list2} c={c} />
        <IconList id="297451b" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list3} c={c} />
      </Box>
      <Box id="9433cfe" c={c}>
        <Text id="8a92a3a" d={s.text} c={c} />
        <Text id="3681af3" d={s.text2} c={c} />
      </Box>
    </Box>
  );
}
