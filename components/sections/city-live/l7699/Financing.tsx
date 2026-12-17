// Section "financing" of the live city layout 7699 (Elementor container d2c95ba). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Button, Heading, IconList, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function FinancingSection({ s, c }: { s: CityPageSections7699['financing']; c: CityPageContext }) {
  return (
    <Box id="d2c95ba" cls="e-con-full e-flex e-con e-parent">
      <Box id="447bb03" cls="e-con-full elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child">
        <Box id="7b74359" cls="e-con-full e-flex e-con e-child">
          <Text id="a97c451" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
          <Heading id="4a264d4" cls="elementor-widget__width-inherit elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
          <Text id="3c8b12c" cls="elementor-widget__width-inherit elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
        </Box>
        <IconList id="956b9cb" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list" d={s.list1} c={c} />
        <Button id="7332192" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit elementor-widget elementor-widget-button" d={s.button1} c={c} />
      </Box>
      <Box id="f636ec8" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"} />
    </Box>
  );
}
