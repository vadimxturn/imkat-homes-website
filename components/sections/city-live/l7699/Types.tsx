// Section "types" of the live city layout 7699 (Elementor container d627439). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, IconBox, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function TypesSection({ s, c }: { s: CityPageSections7699['types']; c: CityPageContext }) {
  return (
    <Box id="d627439" cls="e-con-full e-flex e-con e-parent">
      <Box id="fff7db4" cls="e-con-full elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="ff346d0" cls="e-con-full e-flex e-con e-child">
          <Text id="aa84343" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
          <Heading id="6e0a067" cls="elementor-widget__width-inherit elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
          <Text id="9f26cfb" cls="elementor-widget__width-inherit elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
        </Box>
        <Image id="8edb55a" cls="elementor-widget elementor-widget-image" d={s.photo1} c={c} />
        <Box id="fae5c5c" cls="e-grid e-con-full e-con e-child">
          <Box id="17697b0" cls="e-con-full e-flex e-con e-child">
            <IconBox id="cac5aec" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={s.box1} c={c} />
          </Box>
          <Box id="a5b09a3" cls="e-con-full e-flex e-con e-child">
            <IconBox id="79cadd5" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={s.box2} c={c} />
          </Box>
          <Box id="4b654df" cls="e-con-full e-flex e-con e-child">
            <IconBox id="0febc70" cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start elementor-widget elementor-widget-icon-box" d={s.box3} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
