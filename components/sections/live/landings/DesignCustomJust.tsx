// Elementor section 7b3a600 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { DesignCustomJustData } from './types';

export default function DesignCustomJust({ s, c }: SectionProps<DesignCustomJustData>) {
  return (
    <Box id="7b3a600" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Heading id="6324f26" d={s.title} c={c} />
      <IconList id="385a4f9" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list} c={c} />
      <Image id="1879785" cls="elementor-widget-mobile__width-initial" d={s.photo} c={c} />
      <Button id="5e3b2a6" cls="elementor-align-center" d={s.button} c={c} />
    </Box>
  );
}
