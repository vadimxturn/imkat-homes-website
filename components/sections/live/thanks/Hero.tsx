// Elementor section 9858d35 (thank-you pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, HtmlBlock, Icon, IconList, Note, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="9858d35" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="7d8949d" settings='{"background_background":"classic"}' c={c}>
        <Icon id="5647510" cls="elementor-view-default" d={s.icon} c={c} />
        <Box id="c12f07e" c={c}>
          <Text id="311cddc" d={s.eyebrow} c={c} />
          <Heading id="93970c0" d={s.title} c={c} />
          <Text id="2b34ac2" d={s.text} c={c} />
        </Box>
        <Box id="ec11bd1" settings='{"background_background":"classic"}' c={c}>
          <Box id="35b4ea3" settings='{"background_background":"classic"}' c={c}>
            <Note id="41872f6" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile" d={s.note} c={c} />
            <HtmlBlock id="a67aa7a" d={s.html} c={c} />
          </Box>
        </Box>
        <Box id="27c54ad" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
          <Box id="2632f4c" settings='{"background_background":"classic"}' c={c} />
          <Box id="db00d7b" c={c}>
            <Box id="b669ea9" c={c}>
              <Heading id="5a9bc66" d={s.title2} c={c} />
              <IconList id="544dfd7" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
            </Box>
            <IconList id="e27bb1d" cls="elementor-icon-list--layout-inline elementor-align-start elementor-hidden-mobile elementor-list-item-link-full_width" d={s.list2} c={c} />
            <IconList id="3761e90" cls="elementor-align-start elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list3} c={c} />
            <Button id="96752a8" cls="elementor-align-justify elementor-mobile-align-justify" d={s.button} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
