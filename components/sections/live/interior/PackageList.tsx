// Elementor section 22dfe0f (interior packages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Packages, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PackageListData } from './types';

export default function PackageList({ s, c }: SectionProps<PackageListData>) {
  return (
    <Box id="22dfe0f" cls="e-con-full e-flex e-con e-parent" anchor="packages" c={c}>
      <Box id="f6f8c78" c={c}>
        <Text id="cabac6d" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="56fabd0" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="91fdf9f" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Packages id="9d80bc6" cls="elementor-widget__width-initial" eager={2} d={s.packages} c={c} />
    </Box>
  );
}
