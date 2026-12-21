// Elementor section 5ae8c93 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Form, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ReserveFreeSeatData } from './types';

export default function ReserveFreeSeat({ s, c }: SectionProps<ReserveFreeSeatData>) {
  return (
    <Box id="5ae8c93" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' anchor="reserve-seat" c={c}>
      <Box id="b5ae8f6" c={c}>
        <Box id="7a0cca3" settings='{"background_background":"classic"}' c={c}>
          <Text id="ac86a89" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="2291fc0" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="a337ac1" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Box id="30c16f1" c={c}>
          <Form id="77fa6f2" cls="elementor-button-align-stretch" settings='{"step_next_label":"Next","step_previous_label":"Previous","button_width":"100","step_type":"number_text","step_icon_shape":"circle"}' d={s.form} c={c} />
          <Text id="6e5cfc7" d={s.text2} c={c} />
        </Box>
        <Box id="01f4533" c={c}>
          <Text id="f8b4e41" d={s.text3} c={c} />
        </Box>
      </Box>
      <Box id="c75d14c" settings='{"position":"absolute"}' c={c}>
        <Text id="cb12d93" d={s.text4} c={c} />
        <Image id="b8f12ed" cls="elementor-hidden-tablet elementor-hidden-mobile" d={s.photo} c={c} />
        <Image id="eca404a" cls="elementor-hidden-widescreen elementor-hidden-desktop" d={s.photo2} c={c} />
      </Box>
    </Box>
  );
}
