// Elementor section 2c227795 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SeeWhatsPossibleData } from './types';

export default function SeeWhatsPossible({ s, c }: SectionProps<SeeWhatsPossibleData>) {
  return (
    <Box id="2c227795" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="5a23137d" settings='{"background_background":"gradient"}' c={c}>
        <Heading id="62e43035" cls="elementor-widget__width-initial" d={s.title} c={c} />
        <IconList id="1bdc442c" cls="elementor-icon-list--layout-inline elementor-mobile-align-center elementor-tablet-align-center elementor-list-item-link-full_width" d={s.list} c={c} />
        <Button id="60d1bdbe" cls="elementor-align-center" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
