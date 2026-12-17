// Section "reasons" of the live city layout 29170 (Elementor container 65b7d1b9). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29170 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function ReasonsSection({ s, c }: { s: CityPageSections29170['reasons']; c: CityPageContext }) {
  return (
    <Box id="65b7d1b9" cls="adu-city-section adu-city-why e-flex e-con-boxed e-con e-parent">
      <Box id="16994f07" cls="adu-city-why__head e-flex e-con-boxed e-con e-child">
        <Text id="95add81" cls="adu-city-badge elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="19c582fb" cls="adu-city-why__title adu-title elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
      </Box>
      <Box id="e37a063" cls="e-con-full adu-city-why__body e-flex e-con e-child">
        <Box id="35629486" cls="e-con-full adu-city-why__collage e-flex e-con e-child">
          <Image id="427aef7d" cls="adu-city-why__img-main elementor-widget elementor-widget-image" d={s.photo1} c={c} />
          <Box id="5ff9d93" cls="e-con-full adu-city-why__row e-flex e-con e-child">
            <Image id="4f9ab293" cls="adu-city-why__img-left elementor-widget elementor-widget-image" d={s.photo2} c={c} />
            <Image id="828d23a" cls="adu-city-why__img-right elementor-widget elementor-widget-image" d={s.photo3} c={c} />
          </Box>
        </Box>
        <Box id="1448ae84" cls="e-con-full adu-city-why__text e-flex e-con e-child">
          <Text id="2b5235fb" cls="adu-city-why__para elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
          <Box id="216f44a3" cls="e-con-full adu-city-why__stats e-flex e-con e-child">
            <Box id="75b35e0f" cls="e-con-full adu-city-stat e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
              <Image id="42abb431" cls="adu-city-stat__icon elementor-widget elementor-widget-image" d={s.photo4} c={c} />
              <Heading id="66a610e7" cls="adu-city-stat__value elementor-widget elementor-widget-heading" d={s.heading2} c={c} />
              <Text id="6666598" cls="adu-city-stat__label elementor-widget elementor-widget-text-editor" d={s.text3} c={c} />
            </Box>
            <Box id="4a46cd56" cls="e-con-full adu-city-stat e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
              <Image id="29b8e38b" cls="adu-city-stat__icon elementor-widget elementor-widget-image" d={s.photo5} c={c} />
              <Heading id="5cb7ec9a" cls="adu-city-stat__value elementor-widget elementor-widget-heading" d={s.heading3} c={c} />
              <Text id="53c7fed5" cls="adu-city-stat__label elementor-widget elementor-widget-text-editor" d={s.text4} c={c} />
            </Box>
            <Box id="20668ea" cls="e-con-full adu-city-stat e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
              <Image id="54c8b2a7" cls="adu-city-stat__icon elementor-widget elementor-widget-image" d={s.photo6} c={c} />
              <Heading id="1e55a1fa" cls="adu-city-stat__value elementor-widget elementor-widget-heading" ratingLabel={s.text5} d={s.heading4} c={c} />
              <Text id="499ed790" cls="adu-city-stat__label elementor-widget elementor-widget-text-editor" d={s.text5} c={c} />
            </Box>
            <Box id="2d291c21" cls="e-con-full adu-city-stat e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
              <Image id="5a1970d1" cls="adu-city-stat__icon elementor-widget elementor-widget-image" d={s.photo7} c={c} />
              <Heading id="1f2e3334" cls="adu-city-stat__value elementor-widget elementor-widget-heading" d={s.heading5} c={c} />
              <Text id="79494862" cls="adu-city-stat__label elementor-widget elementor-widget-text-editor" d={s.text6} c={c} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
