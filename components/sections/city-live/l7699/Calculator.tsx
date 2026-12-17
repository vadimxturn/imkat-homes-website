// Section "calculator" of the live city layout 7699 (Elementor container 3df1448). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Calculator } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function CalculatorSection({ s, c }: { s: CityPageSections7699['calculator']; c: CityPageContext }) {
  return (
    <Box id="3df1448" cls="e-con-full e-flex e-con e-parent">
      <Calculator id="dcbab97" cls="elementor-widget elementor-widget-shortcode" d={s.calculator} c={c} />
    </Box>
  );
}
