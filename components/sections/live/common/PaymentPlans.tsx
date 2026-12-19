// Elementor section d2d4763 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PaymentPlansData } from './types';

export default function PaymentPlans({ s, c }: SectionProps<PaymentPlansData>) {
  return (
    <Box id="d2d4763" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="19bd047" c={c}>
        <Text id="d23f2e7" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="bf296ae" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="f43f253" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        {s.list && <IconList id="352b2af" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />}
        {s.list2 && <IconList id="860d679" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list2} c={c} />}
        <Button id="a2cae9a" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
      </Box>
      <Box id="f58fcf3" settings='{"background_background":"classic"}' c={c} />
    </Box>
  );
}
