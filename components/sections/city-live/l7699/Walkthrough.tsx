// Section "walkthrough" of the live city layout 7699 (Elementor container 7f06aeb). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Button, Heading, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function WalkthroughSection({ s, c }: { s: CityPageSections7699['walkthrough']; c: CityPageContext }) {
  return (
    <Box id="7f06aeb" cls="e-con-full e-flex e-con e-parent" settings={"{\"background_background\":\"classic\"}"}>
      <Box id="ef1abc9" cls="e-con-full elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Text id="1bf8367" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="f28824f" cls="elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="159bc78" cls="elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
        <Button id="a7ef48f" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit elementor-widget elementor-widget-button" d={s.button1} c={c} />
      </Box>
    </Box>
  );
}
