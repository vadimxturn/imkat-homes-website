// Elementor section f489798 (the model and project lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, ModelTabs } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AllModelsData } from './types';

export default function AllModels({ s, c }: SectionProps<AllModelsData>) {
  return (
    <Box id="f489798" cls="e-con-full e-flex e-con e-parent" c={c}>
      <ModelTabs id="d95389a" d={s.models} c={c} />
    </Box>
  );
}
