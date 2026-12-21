// Elementor section 3cb9047 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Column, Heading, Image, Section, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FamilyOwnedData } from './types';

export default function FamilyOwned({ s, c }: SectionProps<FamilyOwnedData>) {
  return (
    <Section id="3cb9047" cls="elementor-section-height-min-height elementor-section-boxed elementor-section-height-default elementor-section-items-middle" c={c}>
      <Column id="c823dc3" cls="elementor-col-100" settings='{"background_background":"classic","motion_fx_motion_fx_mouse":"yes","animation":"slideInUp"}' c={c}>
        <Box id="c888476" cls="e-grid e-con-boxed e-con e-parent" c={c}>
          <Box id="0745bbf" c={c}>
            <Heading id="98cb233" d={s.title} c={c} />
            <Text id="426a4a6" cls="elementor-widget__width-initial" d={s.text} c={c} />
            <Button id="842c544" cls="elementor-align-center" d={s.button} c={c} />
          </Box>
          <Box id="d6db95a" c={c}>
            <Image id="2bc240b" d={s.photo} c={c} />
          </Box>
        </Box>
      </Column>
    </Section>
  );
}
