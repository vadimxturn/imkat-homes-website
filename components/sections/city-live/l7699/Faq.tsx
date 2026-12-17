// Section "faq" of the live city layout 7699 (Elementor container e087b81). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Accordion, Box, Button, Heading, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function FaqSection({ s, c }: { s: CityPageSections7699['faq']; c: CityPageContext }) {
  return (
    <Box id="e087b81" cls="e-con-full e-flex e-con e-parent">
      <Box id="c3459b9" cls="e-con-full e-flex e-con e-child">
        <Box id="a901ef6" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\",\"sticky\":\"top\",\"sticky_on\":[\"widescreen\",\"desktop\"],\"sticky_parent\":\"yes\",\"sticky_offset\":40,\"sticky_effects_offset\":0,\"sticky_anchor_link_offset\":0}"}>
          <Heading id="8f89ff5" cls="elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
          <Text id="1e2a5f9" cls="elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
          <Text id="4f72d08" cls="elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
          <Button id="93de1eb" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget elementor-widget-button" d={s.button1} c={c} />
        </Box>
      </Box>
      <Box id="4691dbf" cls="e-con-full e-flex e-con e-child">
        <Accordion id="98a6152" cls="elementor-widget elementor-widget-n-accordion" settings={"{\"default_state\":\"expanded\",\"max_items_expended\":\"one\",\"n_accordion_animation_duration\":{\"unit\":\"ms\",\"size\":400,\"sizes\":[]}}"} d={s.questions} c={c} />
      </Box>
    </Box>
  );
}
