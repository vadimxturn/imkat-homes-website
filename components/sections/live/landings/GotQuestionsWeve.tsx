// Elementor section 2900fb75 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Accordion, Box, Heading } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { GotQuestionsWeveData } from './types';

export default function GotQuestionsWeve({ s, c }: SectionProps<GotQuestionsWeveData>) {
  return (
    <Box id="2900fb75" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="761ca95d" c={c}>
        <Heading id="432f46d6" d={s.title} c={c} />
      </Box>
      <Accordion id="4e35fd0" cls="elementor-widget__width-initial" settings='{"default_state":"all_collapsed","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions} c={c} />
    </Box>
  );
}
