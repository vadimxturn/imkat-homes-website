// Section "dream" of the live city layout 7699 (Elementor container d29ef5c). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function DreamSection({ s, c }: { s: CityPageSections7699['dream']; c: CityPageContext }) {
  return (
    <Box id="d29ef5c" cls="e-con-full e-flex e-con e-parent">
      <Box id="c492059" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="5d7eff3" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
          <Image id="bac6b64" cls="elementor-widget elementor-widget-image" d={s.photo1} c={c} />
          <Heading id="a79e748" cls="elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
          <Text id="aa7daca" cls="elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
          <IconList id="c4ef607" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list1} c={c} />
          <Button id="3ff411a" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit elementor-widget elementor-widget-button" d={s.button1} c={c} />
        </Box>
      </Box>
      <Box id="40757f7" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Image id="05f801f" cls="elementor-widget elementor-widget-image" d={s.photo1} c={c} />
        <Heading id="86b6ac6" cls="elementor-widget elementor-widget-heading" d={s.heading2} c={c} />
        <Text id="0edb52c" cls="elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <IconList id="75f1262" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list1} c={c} />
        <Button id="ac99966" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit elementor-widget elementor-widget-button" d={s.button1} c={c} />
      </Box>
    </Box>
  );
}
