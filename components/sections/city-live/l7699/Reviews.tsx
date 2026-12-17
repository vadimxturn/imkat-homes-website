// Section "reviews" of the live city layout 7699 (Elementor container ca8c3bb). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, HtmlBlock } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function ReviewsSection({ s, c }: { s: CityPageSections7699['reviews']; c: CityPageContext }) {
  return (
    <Box id="ca8c3bb" cls="e-con-full e-flex e-con e-parent">
      <HtmlBlock id="a7f2bf7" cls="elementor-widget elementor-widget-template" wt="template.default" d={s.html1} c={c} />
    </Box>
  );
}
