// Section "cost" of the live city layout 29170 (Elementor container 7ae276f6). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Button, Heading, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29170 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function CostSection({ s, c }: { s: CityPageSections29170['cost']; c: CityPageContext }) {
  return (
    <Box id="7ae276f6" cls="e-con-full adu-city-section adu-city-cost e-flex e-con e-parent">
      <Box id="76d953ee" cls="e-con-full adu-city-overlay__bg e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="581c67e5" cls="e-con-full adu-city-overlay__card e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
          <Box id="1cbb6be1" cls="e-con-full adu-city-cost__copy e-flex e-con e-child">
            <Heading id="6311d247" cls="adu-city-cost__title elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
            <Text id="10b3c789" cls="adu-city-cost__text elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
          </Box>
          <Button id="223f2595" cls="adu-city-cta adu-city-cost__cta elementor-widget elementor-widget-button" d={s.button1} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
