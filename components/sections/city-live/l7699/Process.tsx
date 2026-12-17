// Section "process" of the live city layout 7699 (Elementor container e2f69a9). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function ProcessSection({ s, c }: { s: CityPageSections7699['process']; c: CityPageContext }) {
  return (
    <Box id="e2f69a9" cls="e-con-full e-flex e-con e-parent" settings={"{\"background_background\":\"classic\"}"}>
      <Box id="04c5be3" cls="e-con-full elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child">
        <Text id="ccf766b" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="f8bf665" cls="elementor-widget__width-inherit elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="690ee56" cls="elementor-widget__width-inherit elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
      </Box>
      <Box id="8e333ae" cls="e-con-full elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child">
        <Box id="5f4a3b2" cls="e-con-full e-flex e-con e-child">
          <Image id="ca50440" cls="elementor-widget elementor-widget-image" d={s.photo1} c={c} />
          <Box id="5fc0a1e" cls="e-con-full e-flex e-con e-child">
            <Heading id="40cf01a" cls="elementor-widget elementor-widget-heading" d={s.heading2} c={c} />
            <Text id="996a2d8" cls="elementor-widget elementor-widget-text-editor" d={s.text3} c={c} />
          </Box>
        </Box>
        <Box id="b0235ca" cls="e-con-full e-flex e-con e-child">
          <Image id="ed60961" cls="elementor-widget elementor-widget-image" d={s.photo2} c={c} />
          <Box id="079fb87" cls="e-con-full e-flex e-con e-child">
            <Heading id="c89bdaa" cls="elementor-widget elementor-widget-heading" d={s.heading3} c={c} />
            <Text id="9ea1f84" cls="elementor-widget elementor-widget-text-editor" d={s.text4} c={c} />
          </Box>
        </Box>
        <Box id="c8d13d9" cls="e-con-full elementor-hidden-tablet e-flex e-con e-child">
          <Image id="753d7e7" cls="elementor-widget elementor-widget-image" d={s.photo3} c={c} />
          <Box id="142d98c" cls="e-con-full e-flex e-con e-child">
            <Heading id="b8eb93b" cls="elementor-widget elementor-widget-heading" d={s.heading4} c={c} />
            <Text id="2aaa451" cls="elementor-widget elementor-widget-text-editor" d={s.text5} c={c} />
          </Box>
        </Box>
        <Box id="986778c" cls="e-con-full elementor-hidden-tablet e-flex e-con e-child">
          <Image id="b1244c9" cls="elementor-widget elementor-widget-image" d={s.photo4} c={c} />
          <Box id="0ef093d" cls="e-con-full e-flex e-con e-child">
            <Heading id="ed4e5ee" cls="elementor-widget elementor-widget-heading" d={s.heading5} c={c} />
            <Text id="a92f15d" cls="elementor-widget elementor-widget-text-editor" d={s.text6} c={c} />
          </Box>
        </Box>
      </Box>
      <Box id="4524111" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-mobile e-flex e-con e-child">
        <Box id="4c54eca" cls="e-con-full e-flex e-con e-child">
          <Image id="8d962cf" cls="elementor-widget elementor-widget-image" d={s.photo3} c={c} />
          <Box id="0139147" cls="e-con-full e-flex e-con e-child">
            <Heading id="3125807" cls="elementor-widget elementor-widget-heading" d={s.heading6} c={c} />
            <Text id="554ecaa" cls="elementor-widget elementor-widget-text-editor" d={s.text5} c={c} />
          </Box>
        </Box>
        <Box id="75a4b79" cls="e-con-full e-flex e-con e-child">
          <Image id="faaec62" cls="elementor-widget elementor-widget-image" d={s.photo4} c={c} />
          <Box id="28330ec" cls="e-con-full e-flex e-con e-child">
            <Heading id="6065869" cls="elementor-widget elementor-widget-heading" d={s.heading7} c={c} />
            <Text id="497a755" cls="elementor-widget elementor-widget-text-editor" d={s.text6} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
