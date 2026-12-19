// Elementor section 77a1ba6 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Counter, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BackyardCustomBuildsData } from './types';

const PHOTOS_IDS = [
  { photo: '46a27a4' },
  { photo: 'b9d9350' },
  { photo: '3d81178' },
  { photo: '8322c20' },
] as const;

const PHOTOS_2_IDS = [
  { photo: '54ff491' },
  { photo: 'b910976' },
  { photo: '338f2fb' },
  { photo: '5a624ba' },
] as const;

const ITEMS_IDS = [
  { box: '8d46c5b' },
  { box: 'd38db1a' },
  { box: '2e4e0af' },
  { box: '4b0b6d6' },
  { box: 'f014af2' },
] as const;

const ITEMS_2_IDS = [
  { box: '87374c7' },
  { box: '988be90' },
  { box: 'c51127b' },
] as const;

export default function BackyardCustomBuilds({ s, c }: SectionProps<BackyardCustomBuildsData>) {
  return (
    <Box id="77a1ba6" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="2c11399" c={c}>
        <Heading id="e862c96" cls="elementor-widget__width-initial" d={s.title} c={c} />
      </Box>
      <Box id="1a716fb" cls="e-flex e-con-boxed e-con e-child" c={c}>
        <Box id="7df0dd1" cls="e-grid e-con-full elementor-hidden-mobile e-con e-child" c={c}>
          {s.photos.map((item, i) => {
            const id = PHOTOS_IDS[i]!;
            return (
              <Image key={id.photo} id={id.photo} eager={i < 3 ? 1 : 0} d={item.photo} c={c} />
            );
          })}
        </Box>
        <Box id="5cd429c" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" c={c}>
          {s.photos2.map((item, i) => {
            const id = PHOTOS_2_IDS[i]!;
            return (
              <Image key={id.photo} id={id.photo} d={item.photo} c={c} />
            );
          })}
        </Box>
        <Text id="9a9497e" d={s.text} c={c} />
      </Box>
      <Box id="7e4dd97" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="287c9f9" cls="e-grid e-con-full e-con e-child" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c} />
            );
          })}
          <Box id="439c25f" settings='{"background_background":"classic"}' c={c}>
            <Counter id="8878547" d={s.counter} c={c} />
          </Box>
        </Box>
        <Box id="c731b61" cls="e-grid e-con-full e-con e-child" c={c}>
          <Box id="243368d" settings='{"background_background":"classic"}' c={c}>
            <Counter id="9c27dcf" d={s.counter2} c={c} />
          </Box>
          {s.items2.map((item, i) => {
            const id = ITEMS_2_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c} />
            );
          })}
        </Box>
      </Box>
      <Box id="47a2ae3" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="86b46c0" c={c}>
          <Box id="c727a00" c={c} />
          <Box id="98c301b" settings='{"background_background":"classic"}' c={c}>
            <Counter id="cd189b2" d={s.counter} c={c} />
          </Box>
        </Box>
        <Box id="fb46095" c={c}>
          <Box id="1033be4" c={c} />
        </Box>
        <Box id="a112d09" c={c}>
          <Box id="1e56915" settings='{"background_background":"classic"}' c={c}>
            <Counter id="e8fb22a" d={s.counter2} c={c} />
          </Box>
          <Box id="c4f9506" c={c} />
        </Box>
      </Box>
    </Box>
  );
}
