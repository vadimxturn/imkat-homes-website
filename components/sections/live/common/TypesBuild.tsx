// Elementor section 77583d7 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { TypesBuildData } from './types';

const ITEMS_IDS = [
  { box: '2ee033f', card: '816db13' },
  { box: '0d98f14', card: '8917540' },
  { box: '7580ce7', card: '3316893' },
] as const;

export default function TypesBuild({ s, c }: SectionProps<TypesBuildData>) {
  return (
    <Box id="77583d7" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="e181cd1" c={c}>
        <Heading id="338d654" d={s.title} c={c} />
      </Box>
      {s.items.map((item, i) => {
        const id = ITEMS_IDS[i]!;
        return (
          <Box key={id.box} id={id.box} c={c}>
            <IconBox id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
          </Box>
        );
      })}
    </Box>
  );
}
