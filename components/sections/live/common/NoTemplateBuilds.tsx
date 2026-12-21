// Elementor section 3236560 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Icon, IconList, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { NoTemplateBuildsData } from './types';

export default function NoTemplateBuilds({ s, c }: SectionProps<NoTemplateBuildsData>) {
  return (
    <Box id="3236560" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="438566a7" c={c}>
        <Box id="7d2e7b14" c={c}>
          <Text id="293fe385" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="3fc3b2ee" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="3cb8158d" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <IconList id="220b1bb1" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        <Button id="6dcb2b69" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button} c={c} />
      </Box>
      <Box id="78edacd1" settings='{"background_background":"classic"}' c={c}>
        {s.text2 && (
          <Box id="1501390e" c={c}>
            <Text id="23960748" d={s.text2} c={c} />
            {s.icon && <Icon id="7014eb4c" cls="elementor-view-default" d={s.icon} c={c} />}
          </Box>
        )}
      </Box>
    </Box>
  );
}
