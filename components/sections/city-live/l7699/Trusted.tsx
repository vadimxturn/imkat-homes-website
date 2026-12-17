// Section "trusted" of the live city layout 7699 (Elementor container f549484). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, IconBox, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function TrustedSection({ s, c }: { s: CityPageSections7699['trusted']; c: CityPageContext }) {
  return (
    <Box id="f549484" cls="e-con-full e-flex e-con e-parent">
      <Box id="413f550" cls="e-con-full elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child">
        <Heading id="207a499" cls="elementor-widget__width-auto elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Heading id="8b4207d" cls="elementor-widget elementor-widget-heading" d={s.heading2} c={c} />
        <Text id="2e97241" cls="elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <IconBox id="80d0616" cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default elementor-widget elementor-widget-icon-box" d={s.box1} c={c} />
        <IconBox id="ac8acd9" cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default elementor-widget elementor-widget-icon-box" d={s.box2} c={c} />
        <IconBox id="88faa4a" cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default elementor-widget elementor-widget-icon-box" d={s.box3} c={c} />
      </Box>
      <Box id="ffedf39" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"} />
    </Box>
  );
}
