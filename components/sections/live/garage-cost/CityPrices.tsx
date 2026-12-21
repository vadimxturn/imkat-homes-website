// Elementor section cb0eb93 (what a garage conversion costs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CityPricesData } from './types';

export default function CityPrices({ s, c }: SectionProps<CityPricesData>) {
  return (
    <Box id="cb0eb93" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Text id="d0cdbef" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
      <Heading id="f9801e6" d={s.title} c={c} />
      <Text id="902c2c4" d={s.text} c={c} />
      <Button id="4212539" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
    </Box>
  );
}
