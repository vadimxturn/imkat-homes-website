// Elementor section 236d01c (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Calculator } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FinanceCalculatorData } from './types';

export default function FinanceCalculator({ s, c }: SectionProps<FinanceCalculatorData>) {
  return (
    <Box id="236d01c" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Calculator id="a4582d0" d={s.calculator} c={c} />
    </Box>
  );
}
