// Elementor section 4f96ff1 (the offices page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, GoogleMap, Heading, IconBox, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { SacramentoData } from './types';

export default function Sacramento({ s, c }: SectionProps<SacramentoData>) {
  return (
    <Box id="4f96ff1" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="9b50cf0" c={c}>
        <Text id="8347338" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="ced181e" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="be6802a" d={s.text} c={c} />
        <IconBox id="090623e" cls="elementor-position-inline-start elementor-view-default elementor-mobile-position-block-start" d={s.card} c={c} />
        <IconBox id="ef58059" cls="elementor-position-inline-start elementor-view-default elementor-mobile-position-block-start" d={s.card2} c={c} />
      </Box>
      <Box id="0392198" c={c}>
        <GoogleMap id="9c2a30f" d={s.map} c={c} />
        <Box id="c6197b4" settings='{"background_background":"classic","position":"absolute"}' c={c}>
          <Box id="c13a56a" settings='{"background_background":"classic"}' c={c}>
            <Text id="38e8d87" d={s.text2} c={c} />
          </Box>
          <Box id="6e3ef52" c={c}>
            <IconBox id="9896e19" cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default" d={s.card3} c={c} />
            <Button id="7261230" cls="elementor-align-justify elementor-widget__width-initial elementor-mobile-align-justify" d={s.button} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
