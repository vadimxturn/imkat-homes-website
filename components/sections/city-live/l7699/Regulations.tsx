// Section "regulations" of the live city layout 7699 (Elementor container fbc4e93). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, IconBox, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function RegulationsSection({ s, c }: { s: CityPageSections7699['regulations']; c: CityPageContext }) {
  return (
    <Box id="fbc4e93" cls="e-con-full e-flex e-con e-parent">
      <Box id="e81fd21" cls="e-con-full elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child">
        <Text id="0435589" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="6272209" cls="elementor-widget__width-inherit elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="8efce76" cls="elementor-widget__width-inherit elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
      </Box>
      <Box id="eb437f8" cls="e-grid e-con-full elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-con e-child">
        <Box id="e89e67e" cls="e-con-full e-flex e-con e-child">
          <IconBox id="a59bab4" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={s.box1} c={c} />
        </Box>
        <Box id="d1d2ec1" cls="e-con-full e-flex e-con e-child">
          <IconBox id="3140b3f" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={s.box2} c={c} />
        </Box>
        <Box id="50c8ea6" cls="e-con-full e-flex e-con e-child">
          <IconBox id="92f7472" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={s.box3} c={c} />
        </Box>
        <Box id="ff49049" cls="e-con-full e-flex e-con e-child">
          <IconBox id="b23365d" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={s.box4} c={c} />
        </Box>
        <Box id="0c0c4f5" cls="e-con-full e-flex e-con e-child">
          <IconBox id="929c8dd" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={s.box5} c={c} />
        </Box>
        <Box id="47891a1" cls="e-con-full e-flex e-con e-child">
          <IconBox id="f20e4d5" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={s.box6} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
