// "Frequently Asked Questions About ADUs" (live event layout 1175).
import { Accordion, Box, Button, Heading, Text } from '@/components/sections/city-live/widgets';
import type { EventSectionProps } from './context';

export default function EventFaq({ e, c }: EventSectionProps) {
  const s = e.shared.faq;
  return (
    <Box id="5e0cf1d" cls="e-con-full e-flex e-con e-parent">
      <Box id="b3b9e8d" cls="e-con-full e-flex e-con e-child">
        <Box id="9f236c9" cls="e-con-full e-flex e-con e-child" settings='{"background_background":"classic","sticky":"top","sticky_on":["widescreen","desktop"],"sticky_parent":"yes","sticky_offset":40,"sticky_effects_offset":0,"sticky_anchor_link_offset":0}'>
          <Heading id="7ebec75" cls="elementor-widget elementor-widget-heading" d={s.title} c={c} />
          <Text id="bd049e4" cls="elementor-widget elementor-widget-text-editor" d={s.text} c={c} />
          <Text id="81e6508" cls="elementor-widget elementor-widget-text-editor" d={s.contact} c={c} />
          <Button id="a18a684" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget elementor-widget-button" d={s.button} c={c} />
        </Box>
      </Box>
      <Box id="de0fda8" cls="e-con-full e-flex e-con e-child">
        <Accordion id="365753f" cls="elementor-widget elementor-widget-n-accordion" settings='{"default_state":"expanded","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions} c={c} />
      </Box>
    </Box>
  );
}
