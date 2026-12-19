// Elementor section e8e50a0 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { StatsHeroData } from './types';

export default function StatsHero({ s, c }: SectionProps<StatsHeroData>) {
  return (
    <Box id="e8e50a0" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="cf592c4" settings='{"background_background":"classic"}' c={c}>
        <Box id="a557ad7" c={c}>
          {s.eyebrow && <Text id="813d3b4" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />}
          {s.text && <Text id="62c0cde" cls="elementor-widget__width-auto" d={s.text} c={c} />}
          <Heading id="418bc52" cls="elementor-hidden-tablet elementor-hidden-mobile" d={s.title} c={c} />
          {s.title2 && <Heading id="c0bb6e7" d={s.title2} c={c} />}
          {s.title3 && <Heading id="be49953" cls="elementor-hidden-widescreen elementor-hidden-desktop" d={s.title3} c={c} />}
          <Text id="096e486" d={s.text2} c={c} />
        </Box>
        {s.button && <Button id="82ad2c5" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />}
        {s.button2 && (
          <Box id="2a4858f" c={c}>
            <Button id="234ef5a" cls="elementor-align-left elementor-mobile-align-justify" d={s.button2} c={c} />
            {s.button3 && <Button id="82ad2c5-2" cls="elementor-align-left elementor-mobile-align-justify" d={s.button3} c={c} />}
          </Box>
        )}
      </Box>
    </Box>
  );
}
