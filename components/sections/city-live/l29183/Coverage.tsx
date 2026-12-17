// Section "coverage" of the live city layout 29183 (Elementor container 7d8142f0). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29183 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function CoverageSection({ s, c }: { s: CityPageSections29183['coverage']; c: CityPageContext }) {
  return (
    <Box id="7d8142f0" cls="adu-city-section adu-cities-coverage e-flex e-con-boxed e-con e-parent">
      <Box id="1743ebc1" cls="adu-cities-coverage__head e-flex e-con-boxed e-con e-child">
        <Text id="480d242a" cls="adu-city-badge elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="1da7b041" cls="adu-cities-coverage__title adu-title elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="2607f081" cls="adu-cities-coverage__sub elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
      </Box>
      <Box id="7cfae2ac" cls="e-con-full adu-cities-coverage__cards e-flex e-con e-child">
        <Box id="50a0086d" cls="e-con-full adu-cities-region-card e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
          <Box id="351edfea" cls="e-con-full adu-cities-region-card__copy e-flex e-con e-child">
            <Heading id="48490469" cls="adu-cities-region-card__title elementor-widget elementor-widget-heading" d={s.heading2} c={c} />
            <Text id="61efa9d6" cls="adu-cities-region-card__text elementor-widget elementor-widget-text-editor" d={s.text3} c={c} />
          </Box>
        </Box>
        <Box id="533ba2e0" cls="e-con-full adu-cities-region-card e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
          <Box id="6eccd126" cls="e-con-full adu-cities-region-card__copy e-flex e-con e-child">
            <Heading id="5ab9a4de" cls="adu-cities-region-card__title elementor-widget elementor-widget-heading" d={s.heading3} c={c} />
            <Text id="747fa6cb" cls="adu-cities-region-card__text elementor-widget elementor-widget-text-editor" d={s.text4} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
