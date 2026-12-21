// Elementor section 79f4503 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Accordion, Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FrequentlyAskedQuestions3Data } from './types';

export default function FrequentlyAskedQuestions3({ s, c }: SectionProps<FrequentlyAskedQuestions3Data>) {
  return (
    <Box id="79f4503" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="2d47b86" c={c}>
        <Text id="b061cff" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="1c17dac" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="4d6c67c" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="5678edb" cls="e-flex e-con-boxed e-con e-child" c={c}>
        <Box id="561044a" c={c}>
          <Accordion id="eb6f905" settings='{"default_state":"all_collapsed","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions} c={c} />
        </Box>
        <Box id="61de222" c={c}>
          <Accordion id="78d767b" settings='{"default_state":"all_collapsed","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions2} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
