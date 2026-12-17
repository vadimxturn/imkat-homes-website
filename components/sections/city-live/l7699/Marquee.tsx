// Section "marquee" of the live city layout 7699 (Elementor container 6e4926e). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, HtmlBlock } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function MarqueeSection({ s, c }: { s: CityPageSections7699['marquee']; c: CityPageContext }) {
  return (
    <Box id="6e4926e" cls="e-con-full e-flex e-con e-parent">
      <Box id="4430192" cls="e-con-full elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <HtmlBlock id="70e337d" cls="elementor-widget elementor-widget-html" d={s.html1} c={c} />
      </Box>
    </Box>
  );
}
