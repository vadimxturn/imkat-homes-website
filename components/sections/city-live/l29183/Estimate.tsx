// Section "estimate" of the live city layout 29183 (Elementor container 243c93d). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Button, Heading, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29183 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function EstimateSection({ s, c }: { s: CityPageSections29183['estimate']; c: CityPageContext }) {
  return (
    <Box id="243c93d" cls="adu-city-section adu-cities-estimate e-flex e-con-boxed e-con e-parent">
      <Box id="21234090" cls="e-con-full adu-city-estimate__box e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Text id="77958f62" cls="adu-city-badge elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="1c88befb" cls="adu-city-estimate__title elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="3d7e4578" cls="adu-city-estimate__text elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
        <Button id="65ea6aab" cls="adu-city-cta elementor-widget elementor-widget-button" d={s.button1} c={c} />
      </Box>
    </Box>
  );
}
