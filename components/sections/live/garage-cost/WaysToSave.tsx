// Elementor section df05917 (what a garage conversion costs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Calculator, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { WaysToSaveData } from './types';

export default function WaysToSave({ s, c }: SectionProps<WaysToSaveData>) {
  return (
    <Box id="df05917" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="672a02b" c={c}>
        <Text id="fe26ee2" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="3c0a0b4" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="326ac8b" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        <Calculator id="732deda" d={s.calculator} c={c} />
      </Box>
    </Box>
  );
}
