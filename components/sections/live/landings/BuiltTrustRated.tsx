// Elementor section f3503dc (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BuiltTrustRatedData } from './types';

const PHOTOS_IDS = [
  { photo: 'd81683e' },
  { photo: 'b01829c' },
  { photo: 'ca8f874' },
  { photo: '964a71d' },
] as const;

const PHOTOS_2_IDS = [
  { photo: 'c568791' },
  { photo: 'bc971c4' },
  { photo: '5dbc1e4' },
  { photo: '2216718' },
] as const;

export default function BuiltTrustRated({ s, c }: SectionProps<BuiltTrustRatedData>) {
  return (
    <Box id="f3503dc" cls="e-flex e-con-boxed e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="964f638" c={c}>
        <Box id="963760f" c={c}>
          <Image id="38b1295" eager={1} d={s.photo} c={c} />
          <IconList id="69022f4" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list} c={c} />
        </Box>
        <Text id="02afbb8" d={s.eyebrow} c={c} />
      </Box>
      <Box id="8e41368" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
        {s.photos.map((item, i) => {
          const id = PHOTOS_IDS[i]!;
          return (
            <Image key={id.photo} id={id.photo} eager={i < 3 ? 1 : 0} d={item.photo} c={c} />
          );
        })}
      </Box>
      <Box id="5ce0ceb" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" c={c}>
        {s.photos2.map((item, i) => {
          const id = PHOTOS_2_IDS[i]!;
          return (
            <Image key={id.photo} id={id.photo} d={item.photo} c={c} />
          );
        })}
      </Box>
    </Box>
  );
}
