// Section "slideshow" of the live city layout 7699 (Elementor container a895c5b). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, HtmlBlock } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function SlideshowSection({ s, c }: { s: CityPageSections7699['slideshow']; c: CityPageContext }) {
  return (
    <Box id="a895c5b" cls="e-con-full e-flex e-con e-parent">
      <HtmlBlock id="49e0147" cls="elementor-widget elementor-widget-html" d={s.html1} c={c} />
    </Box>
  );
}
