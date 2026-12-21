// Elementor section 123f3757 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Calculator } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CostCalculatorData } from './types';

export default function CostCalculator({ s, c }: SectionProps<CostCalculatorData>) {
  return (
    <Box id="123f3757" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      <Calculator id="35a06f02" d={s.calculator} c={c} />
    </Box>
  );
}
