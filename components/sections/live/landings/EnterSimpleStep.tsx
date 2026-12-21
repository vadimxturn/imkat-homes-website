// Elementor section 14ee2a9f (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Divider, Heading, Icon, IconBox, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { EnterSimpleStepData } from './types';

export default function EnterSimpleStep({ s, c }: SectionProps<EnterSimpleStepData>) {
  return (
    <Box id="14ee2a9f" cls="e-con-full elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-widescreen e-flex e-con e-child" c={c}>
      <Box id="452b4cde" cls="e-flex e-con-boxed e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Heading id="69aa268f" cls="elementor-widget-mobile__width-initial" d={s.title} c={c} />
        <Text id="3e7f5fb0" cls="elementor-widget__width-initial" d={s.text} c={c} />
        <Box id="5d55a9a9" c={c}>
          <Text id="5e7f957b" cls="elementor-widget__width-initial" d={s.text2} c={c} />
          <Divider id="561a07b1" cls="elementor-widget-divider--view-line" d={s.divider} c={c} />
        </Box>
        <IconBox id="2e8a6ebc" cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default" d={s.card} c={c} />
        <Box id="3a7557b6" settings='{"background_background":"classic"}' to={s.link} c={c}>
          <Text id="975ec3" d={s.text3} c={c} />
          <Icon id="307b7df6" cls="elementor-view-default" d={s.icon} c={c} />
        </Box>
        <Text id="3e45de6f" cls="elementor-widget__width-initial" d={s.text4} c={c} />
        <Box id="34e1548f" c={c}>
          <Text id="3af7bbe" cls="elementor-widget__width-initial" d={s.text5} c={c} />
          <Divider id="47e3a537" cls="elementor-widget-divider--view-line" d={s.divider} c={c} />
        </Box>
        <IconBox id="4ef105a7" cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default" d={s.card2} c={c} />
        <Box id="6729cc87" settings='{"background_background":"classic"}' to={s.link2} c={c}>
          <Text id="346b339" d={s.text6} c={c} />
          <Icon id="210b24bd" cls="elementor-view-default" d={s.icon2} c={c} />
        </Box>
        <Text id="7cffd2c5" cls="elementor-widget__width-initial" d={s.text7} c={c} />
        <Box id="5181b559" c={c}>
          <Text id="4bbdc6" cls="elementor-widget__width-initial" d={s.text5} c={c} />
          <Divider id="377848f1" cls="elementor-widget-divider--view-line" d={s.divider} c={c} />
        </Box>
        <IconBox id="6186592c" cls="elementor-position-inline-start elementor-mobile-position-inline-start elementor-view-default" d={s.card2} c={c} />
        <Box id="737aecd3" settings='{"background_background":"classic"}' to={s.link3} c={c}>
          <Text id="75022ab1" d={s.text6} c={c} />
          <Icon id="31e8a9d2" cls="elementor-view-default" d={s.icon2} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
