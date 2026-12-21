// Elementor section 0a02fba (the questions page). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Accordion, Box, Button, FaqList, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { QuestionGroupsData } from './types';

const BUTTONS_IDS = [
  { button: '5da1f89' },
  { button: '812bdb7' },
  { button: 'b534467' },
] as const;

export default function QuestionGroups({ s, c }: SectionProps<QuestionGroupsData>) {
  return (
    <Box id="0a02fba" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="0d01b4d" c={c}>
        <Heading id="573e844" d={s.title} c={c} />
        <Text id="958e4ac" d={s.text} c={c} />
      </Box>
      <Box id="5bc4747" settings='{"background_background":"classic","sticky":"top","sticky_offset":80,"sticky_offset_tablet":50,"sticky_offset_mobile":58,"sticky_on":["widescreen","desktop","tablet","mobile"],"sticky_effects_offset":0,"sticky_anchor_link_offset":0}' c={c}>
        <Box id="6115893" settings='{"background_background":"classic"}' c={c}>
          <Button id="9bbb111" cls="elementor-widget__width-auto elementor-widget-tablet__width-auto elementor-widget-mobile__width-auto my-btn" d={s.button} c={c} />
          <Button id="0badf8f" cls="elementor-widget__width-auto elementor-widget-tablet__width-auto elementor-widget-mobile__width-auto my-btn" d={s.button2} c={c} />
          {s.buttons.map((item, i) => {
            const id = BUTTONS_IDS[i]!;
            return (
              <Button key={id.button} id={id.button} cls="elementor-widget__width-auto elementor-widget-mobile__width-auto my-btn" d={item.button} c={c} />
            );
          })}
        </Box>
      </Box>
      <Box id="b676514" cls="e-flex e-con-boxed e-con e-child" c={c}>
        <Box id="916ba30" cls="e-con-full scroll e-flex e-con e-child" anchor="adu-process" c={c}>
          <Heading id="726e5de" d={s.title2} c={c} />
          {s.questions && <FaqList id="a50c166-list" cls="elementor-widget__width-inherit" settings='{"default_state":"expanded","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions} c={c} />}
          {s.questions2 && <Accordion id="a50c166" cls="elementor-widget__width-inherit" settings='{"default_state":"expanded","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions2} c={c} />}
        </Box>
        {s.title3 && (
          <Box id="5438ed3" cls="e-con-full scroll e-flex e-con e-child" anchor="cost-financing" c={c}>
            <Heading id="bb2f1d2" d={s.title3} c={c} />
            {s.questions3 && <Accordion id="d825db2" cls="elementor-widget__width-inherit" settings='{"default_state":"expanded","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions3} c={c} />}
          </Box>
        )}
        {s.title4 && (
          <Box id="212ee1c" cls="e-con-full scroll e-flex e-con e-child" anchor="design-finishes" c={c}>
            <Heading id="fdc62fc" d={s.title4} c={c} />
            {s.questions4 && <Accordion id="bfdede4" cls="elementor-widget__width-inherit" settings='{"default_state":"expanded","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions4} c={c} />}
          </Box>
        )}
        {s.title5 && (
          <Box id="27abcef" cls="e-con-full scroll e-flex e-con e-child" anchor="property" c={c}>
            <Heading id="29a90e4" d={s.title5} c={c} />
            {s.questions5 && <Accordion id="d2985f6" cls="elementor-widget__width-inherit" settings='{"default_state":"expanded","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions5} c={c} />}
          </Box>
        )}
        {s.title6 && (
          <Box id="aee09ef" cls="e-con-full scroll e-flex e-con e-child" anchor="construction-warranty" c={c}>
            <Heading id="bb64a62" d={s.title6} c={c} />
            {s.questions6 && <Accordion id="6c6ead4" cls="elementor-widget__width-inherit" settings='{"default_state":"expanded","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}' d={s.questions6} c={c} />}
          </Box>
        )}
      </Box>
    </Box>
  );
}
