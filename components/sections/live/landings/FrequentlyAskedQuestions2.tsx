// Elementor section 1fc4522 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Accordion, Box, Button, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FrequentlyAskedQuestions2Data } from './types';

export default function FrequentlyAskedQuestions2({ s, c }: SectionProps<FrequentlyAskedQuestions2Data>) {
  return (
    <Box id="1fc4522" cls="e-flex e-con-boxed e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="e1a28ff" c={c}>
        <Box id="b8e5c03" c={c}>
          <Box id="8ecec5a" settings='{"background_background":"classic","sticky":"top","sticky_on":["widescreen","desktop"],"sticky_parent":"yes","sticky_offset":40,"sticky_effects_offset":0,"sticky_anchor_link_offset":0}' c={c}>
            <Heading id="84b9746" d={s.title} c={c} />
            <Text id="a5dcfc9" d={s.text} c={c} />
            <Text id="ec169dd" d={s.text2} c={c} />
            <Button id="c74e0ef" cls="elementor-align-justify elementor-mobile-align-justify" d={s.button} c={c} />
          </Box>
        </Box>
        <Box id="b9a0edb" c={c}>
          <Accordion id="83cd9ed" settings='{"default_state":"expanded","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
