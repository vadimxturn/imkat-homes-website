// Elementor section c7a5447 (ADUs for retirement). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, ModelCards, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ModelChoiceData } from './types';

export default function ModelChoice({ s, c }: SectionProps<ModelChoiceData>) {
  return (
    <Box id="c7a5447" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="23c95a7" c={c}>
        <Text id="64a3330" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="e20ce94" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="57dbf1a" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <ModelCards id="e7d232a" cls="elementor-widget__width-inherit" eager={4} d={s.models} c={c} />
    </Box>
  );
}
