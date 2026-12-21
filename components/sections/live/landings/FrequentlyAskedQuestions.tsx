// Elementor section 4a5d5c3 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Accordion, Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FrequentlyAskedQuestionsData } from './types';

export default function FrequentlyAskedQuestions({ s, c }: SectionProps<FrequentlyAskedQuestionsData>) {
  return (
    <Box id="4a5d5c3" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="deecb33" c={c}>
        <Text id="ae40125" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="e0ffa02" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="27e6f21" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="148b49c" c={c}>
        <Box id="11d3922" c={c}>
          <Accordion id="e8f209a" settings='{"default_state":"all_collapsed","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions} c={c} />
        </Box>
        <Box id="3bef90f" c={c}>
          <Accordion id="d255ab6" settings='{"default_state":"all_collapsed","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions2} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
