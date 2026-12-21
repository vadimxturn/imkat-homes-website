// Elementor section 7cb0260 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Countdown, Heading, HtmlBlock, Icon, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SeminarHeroData } from './types';

export default function SeminarHero({ s, c }: SectionProps<SeminarHeroData>) {
  return (
    <Box id="7cb0260" cls="e-con-full hero-section e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="3fc1378" c={c}>
        <Image id="3f0fc51" d={s.photo} c={c} />
      </Box>
      <Box id="fe622e5" c={c}>
        <Box id="3a9189a" settings='{"background_background":"classic"}' c={c}>
          <Box id="9d45a9f" c={c}>
            <Text id="3cf9ba7" d={s.eyebrow} c={c} />
            <Icon id="1b5e477" cls="elementor-view-default" d={s.icon} c={c} />
          </Box>
        </Box>
        <Box id="9039a5d" c={c}>
          <Heading id="081a6ab" d={s.title} c={c} />
          <Text id="bfa41fe" d={s.text} c={c} />
          <IconList id="1b82b89" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          <Countdown id="64be5fc" cls="elementor-countdown--label-block" d={s.countdown} c={c} />
          <Button id="c65ff00" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
          <Text id="d51f69f" d={s.text2} c={c} />
        </Box>
        <Box id="cc59e75" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" settings='{"position":"absolute"}' c={c}>
          <Image id="6eb52aa" cls="e-transform" settings='{"_transform_rotateZ_effect":{"unit":"px","size":12,"sizes":[]},"_transform_rotateZ_effect_widescreen":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_tablet":{"unit":"deg","size":"","sizes":[]},"_transform_rotateZ_effect_mobile":{"unit":"deg","size":"","sizes":[]}}' d={s.photo2} c={c} />
          <Text id="a7690a2" cls="elementor-widget-mobile__width-initial" d={s.text3} c={c} />
        </Box>
      </Box>
      <Image id="e090090" cls="elementor-absolute" settings='{"_position":"absolute"}' d={s.photo3} c={c} />
      <HtmlBlock id="231d667" d={s.html} c={c} />
    </Box>
  );
}
