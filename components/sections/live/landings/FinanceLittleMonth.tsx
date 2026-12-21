// Elementor section 7b994bd2 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Column, Heading, IconList, Image, Section, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FinanceLittleMonthData } from './types';

export default function FinanceLittleMonth({ s, c }: SectionProps<FinanceLittleMonthData>) {
  return (
    <Section id="7b994bd2" cls="elementor-section-boxed elementor-section-height-default elementor-section-height-default" c={c}>
      <Column id="2c447509" cls="elementor-col-50" settings='{"animation":"fadeInLeft"}' c={c}>
        <Heading id="49d60ce6" cls="elementor-widget-mobile__width-initial" d={s.title} c={c} />
        <Text id="21ad0017" d={s.text} c={c} />
        <Box id="44c74fa3" settings='{"background_background":"classic"}' to={s.link} c={c}>
          <Heading id="951feeb" d={s.title2} c={c} />
          <IconList id="4e75668c" cls="elementor-icon-list--layout-inline elementor-list-item-link-full_width" d={s.list} c={c} />
        </Box>
      </Column>
      <Column id="29ae80fc" cls="elementor-col-50" c={c}>
        <Image id="51bd7c06" settings='{"_animation":"fadeIn"}' d={s.photo} c={c} />
      </Column>
    </Section>
  );
}
