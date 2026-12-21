// Elementor section 415c3d7d (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Icon, Image, Rating, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BayAreaHeroData } from './types';

export default function BayAreaHero({ s, c }: SectionProps<BayAreaHeroData>) {
  return (
    <Box id="415c3d7d" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Text id="548693b6" d={s.eyebrow} c={c} />
      <Heading id="46e2ee2a" cls="elementor-widget-mobile__width-initial elementor-widget__width-initial" d={s.title} c={c} />
      <Text id="7dc12edb" cls="elementor-widget-mobile__width-initial" d={s.text} c={c} />
      <Button id="86a4fe3" cls="elementor-align-center" anchor="get_my_free_auote" d={s.button} c={c} />
      <Box id="466113d" cls="e-grid e-con-full e-con e-child" c={c}>
        <Box id="7f2aa4f2" c={c}>
          <Icon id="70a977ab" cls="elementor-view-default" d={s.icon} c={c} />
          <Rating id="489c686c" cls="elementor-hidden-mobile" d={s.rating} c={c} />
          <Text id="cbc22f8" d={s.text2} c={c} />
        </Box>
        <Box id="6afb7f0f" c={c}>
          <Icon id="40eeb286" cls="elementor-view-default" d={s.icon2} c={c} />
          <Text id="2026ebb8" d={s.text3} c={c} />
        </Box>
        <Box id="741ff236" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
          <Icon id="37d2caf" cls="elementor-view-default" d={s.icon} c={c} />
          <Rating id="908afe8" cls="elementor-hidden-mobile" d={s.rating} c={c} />
          <Text id="547bb6cd" d={s.text2} c={c} />
        </Box>
      </Box>
      <Image id="67ce350d" cls="elementor-hidden-desktop elementor-hidden-widescreen" eager={1} d={s.photo} c={c} />
    </Box>
  );
}
