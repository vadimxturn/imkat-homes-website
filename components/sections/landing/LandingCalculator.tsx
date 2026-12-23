// The cost calculator (Elementor section of the city ad landing pages)
import { Box, Calculator } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CalculatorBlockData } from '@/types/landingBlocks';

export default function LandingCalculator({ s, c }: SectionProps<CalculatorBlockData>) {
  return (
    <Box id="59abc150" cls="e-con-full ikl-reuse-12177f9 e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="6f335113" c={c}>
        <Calculator id="3af42b09" d={s.calculator} c={c} />
      </Box>
    </Box>
  );
}
