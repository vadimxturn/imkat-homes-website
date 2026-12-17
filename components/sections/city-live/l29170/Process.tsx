// Section "process" of the live city layout 29170 (Elementor container 513bf337). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Heading, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29170 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function ProcessSection({ s, c }: { s: CityPageSections29170['process']; c: CityPageContext }) {
  return (
    <Box id="513bf337" cls="e-con-full adu-city-section adu-city-process e-flex e-con e-parent" settings={"{\"background_background\":\"classic\"}"}>
      <Box id="545c4dcb" cls="adu-city-process__copy e-flex e-con-boxed e-con e-child">
        <Text id="28dbb3fb" cls="adu-city-badge elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
        <Heading id="5dea8bfe" cls="adu-city-process__title adu-title elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="464bd4a7" cls="adu-city-process__text elementor-widget elementor-widget-text-editor" d={s.text2} c={c} />
      </Box>
      <Image id="1cb502e9" cls="adu-city-process__sketch elementor-widget elementor-widget-image" d={s.photo1} c={c} />
    </Box>
  );
}
