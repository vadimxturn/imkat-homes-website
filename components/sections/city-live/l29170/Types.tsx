// Section "types" of the live city layout 29170 (Elementor container 55c1ae07). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29170 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function TypesSection({ s, c }: { s: CityPageSections29170['types']; c: CityPageContext }) {
  return (
    <Box id="55c1ae07" cls="adu-city-section adu-city-types e-flex e-con-boxed e-con e-parent">
      <Box id="3dd2ef41" cls="adu-city-types__head e-flex e-con-boxed e-con e-child">
        <Text id="5d7bc931" cls="adu-city-badge elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="2899c376" cls="adu-city-types__title adu-title elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="4ddcee66" cls="adu-city-types__sub elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
      </Box>
      <Box id="53d0d18a" cls="e-con-full adu-city-types__cards e-flex e-con e-child">
        <Box id="35472a9e" cls="e-con-full adu-city-type-card e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
          <Box id="3a69121b" cls="e-con-full adu-city-type-card__copy e-flex e-con e-child">
            <Heading id="48f1c066" cls="adu-city-type-card__title elementor-widget elementor-widget-heading" d={s.heading2} c={c} />
            <Text id="4c56744d" cls="adu-city-type-card__text elementor-widget elementor-widget-text-editor" d={s.text3} c={c} />
          </Box>
        </Box>
        <Box id="310a4588" cls="e-con-full adu-city-type-card e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
          <Box id="7325f924" cls="e-con-full adu-city-type-card__copy e-flex e-con e-child">
            <Heading id="2b7893bc" cls="adu-city-type-card__title elementor-widget elementor-widget-heading" d={s.heading3} c={c} />
            <Text id="690f7ae1" cls="adu-city-type-card__text elementor-widget elementor-widget-text-editor" d={s.text4} c={c} />
          </Box>
        </Box>
        <Box id="36b0d515" cls="e-con-full adu-city-type-card e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
          <Box id="581b7a0f" cls="e-con-full adu-city-type-card__copy e-flex e-con e-child">
            <Heading id="330e9b29" cls="adu-city-type-card__title elementor-widget elementor-widget-heading" d={s.heading4} c={c} />
            <Text id="6d7fad2" cls="adu-city-type-card__text elementor-widget elementor-widget-text-editor" d={s.text5} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
