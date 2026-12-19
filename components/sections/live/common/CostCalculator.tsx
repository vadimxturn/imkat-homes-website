// Elementor section 12177f9 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Calculator } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CostCalculatorData } from './types';

export default function CostCalculator({ s, c }: SectionProps<CostCalculatorData>) {
  return (
    <Box id="12177f9" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Calculator id="9d99c47" d={s.calculator} c={c} />
    </Box>
  );
}
