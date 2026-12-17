// Section "regulations" of the live city layout 29170 (Elementor container 1b150d67). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29170 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function RegulationsSection({ s, c }: { s: CityPageSections29170['regulations']; c: CityPageContext }) {
  return (
    <Box id="1b150d67" cls="e-con-full adu-city-section adu-city-neighborhoods e-flex e-con e-parent">
      <Box id="6babf93f" cls="e-con-full adu-city-overlay__bg e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="1eac174b" cls="e-con-full adu-city-overlay__card e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
          <Image id="6ef4c2f0" cls="adu-city-overlay__logo elementor-widget elementor-widget-image" d={s.photo1} c={c} />
          <Heading id="3ea1b7e5" cls="adu-city-neighborhoods__title elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
          <Text id="374e1840" cls="adu-city-neighborhoods__text elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
