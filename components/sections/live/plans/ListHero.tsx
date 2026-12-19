// Elementor section a1a9ace (pre-approved and pre-planned ADUs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ListHeroData } from './types';

export default function ListHero({ s, c }: SectionProps<ListHeroData>) {
  return (
    <Box id="a1a9ace" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="5af2f9d" settings='{"background_background":"classic"}' c={c}>
        <Box id="6bd0245" c={c}>
          <Text id="bf42869" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="455b5e1" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="69517dc" cls="elementor-widget__width-inherit" d={s.text} c={c} />
          <IconList id="6e0aebb" cls="elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
          <Box id="0caf28b" c={c}>
            <Button id="e5ea287" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
            <Button id="14d9f38" cls="elementor-align-left elementor-mobile-align-justify" d={s.button2} c={c} />
          </Box>
        </Box>
        <Box id="1fd0423" settings='{"background_background":"classic"}' c={c} />
      </Box>
    </Box>
  );
}
