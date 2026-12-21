// Elementor section 3e9bed98 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Countdown, Heading, HtmlBlock, IconList } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CountdownKGiveawayData } from './types';

export default function CountdownKGiveaway({ s, c }: SectionProps<CountdownKGiveawayData>) {
  return (
    <Box id="3e9bed98" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="2bce1284" settings='{"background_background":"classic"}' c={c}>
        <Box id="470431c7" c={c}>
          <Heading id="ab7f193" d={s.title} c={c} />
          <IconList id="5e9576f5" cls="elementor-icon-list--layout-inline elementor-mobile-align-start elementor-tablet-align-center elementor-list-item-link-full_width" d={s.list} c={c} />
        </Box>
        <Box id="5ed74164" c={c}>
          <Countdown id="403f2877" cls="elementor-countdown--label-block" d={s.countdown} c={c} />
          <HtmlBlock id="1b19f12a" cls="elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile elementor-hidden-widescreen" d={s.html} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
