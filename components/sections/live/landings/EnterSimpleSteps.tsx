// Elementor section 33c42449 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Divider, Heading, Icon, IconBox, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { EnterSimpleStepsData } from './types';

const ITEMS_IDS = [
  { box: '1ea9c4ae', box2: '4bc4fc97', eyebrow: '3c0a298b', divider: '1799ff48', card: '632bb888', box3: '49b5bf4e', text: '75d53f6', icon: '49b0abae' },
  { box: '43f47fc6', box2: '1e1db6ee', eyebrow: '50cfe787', divider: '3dbae98d', card: '3f126416', box3: '59d54abf', text: '1dbd93a4', icon: '41190fc7' },
  { box: '2a6b6e0c', box2: '36714bc8', eyebrow: '1aa86bf3', divider: '3f8fa72e', card: '679e215', box3: '7edfaa9f', text: '287106f4', icon: '7ef2da69' },
] as const;

export default function EnterSimpleSteps({ s, c }: SectionProps<EnterSimpleStepsData>) {
  return (
    <Box id="33c42449" cls="e-con-full elementor-hidden-mobile e-flex e-con e-parent" c={c}>
      <Box id="4613c80b" settings='{"background_background":"classic"}' c={c}>
        <Box id="2955be35" settings='{"sticky":"top","sticky_parent":"yes","sticky_on":["widescreen","desktop","tablet","mobile"],"sticky_offset":0,"sticky_effects_offset":0,"sticky_anchor_link_offset":0}' c={c}>
          <Box id="76bc8f3" c={c}>
            <Heading id="72f7c415" d={s.title} c={c} />
            <Text id="5429fbac" cls="elementor-widget__width-initial" d={s.text} c={c} />
          </Box>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Box id={id.box2} c={c}>
                  <Text id={id.eyebrow} cls="elementor-widget__width-initial" d={item.eyebrow} c={c} />
                  <Divider id={id.divider} cls="elementor-widget-divider--view-line" d={item.divider} c={c} />
                </Box>
                <IconBox id={id.card} cls="elementor-position-inline-start elementor-view-default elementor-mobile-position-block-start" d={item.card} c={c} />
                <Box id={id.box3} settings='{"background_background":"classic"}' to={item.link} c={c}>
                  <Text id={id.text} d={item.text} c={c} />
                  <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
