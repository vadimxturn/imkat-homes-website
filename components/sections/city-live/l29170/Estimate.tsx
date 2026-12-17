// Section "estimate" of the live city layout 29170 (Elementor container 2eb5df05). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Button, Heading, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29170 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function EstimateSection({ s, c }: { s: CityPageSections29170['estimate']; c: CityPageContext }) {
  return (
    <Box id="2eb5df05" cls="adu-city-section adu-city-estimate e-flex e-con-boxed e-con e-parent">
      <Box id="702d7274" cls="e-con-full adu-city-estimate__box e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Text id="155b4637" cls="adu-city-badge elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="50018cae" cls="adu-city-estimate__title elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="235d9d28" cls="adu-city-estimate__text elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
        <Button id="27b15fc2" cls="adu-city-cta elementor-widget elementor-widget-button" d={s.button1} c={c} />
      </Box>
    </Box>
  );
}
