// Elementor section 5e97c90 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Models, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ModelTabsData } from './types';

export default function ModelTabs({ s, c }: SectionProps<ModelTabsData>) {
  return (
    <Box id="5e97c90" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="c69c450" c={c}>
        <Text id="cc9418a" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="84dbe51" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="0333ac9" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      {s.models && <Models id="e4d6f1c" cls="elementor-widget__width-inherit" d={s.models} c={c} />}
    </Box>
  );
}
