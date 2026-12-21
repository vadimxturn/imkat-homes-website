// Elementor section cb021c3 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Counter, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BackyardCustomBuildsData } from './types';

const PHOTOS_IDS = [
  { photo: '76e172e6' },
  { photo: '786cc2fb' },
  { photo: '76fac3a9' },
  { photo: '2837c9e5' },
] as const;

const PHOTOS_2_IDS = [
  { photo: '2276b570' },
  { photo: 'a54a47c' },
  { photo: '5701bb8c' },
  { photo: '112ac091' },
] as const;

const ITEMS_IDS = [
  { box: '7836ad33' },
  { box: '3d6c89fa' },
  { box: '675445a4' },
  { box: '4e6b76aa' },
  { box: '15ece869' },
] as const;

const ITEMS_2_IDS = [
  { box: '60d3c0f8' },
  { box: '766de69f' },
  { box: '7b0c46ef' },
] as const;

export default function BackyardCustomBuilds({ s, c }: SectionProps<BackyardCustomBuildsData>) {
  return (
    <Box id="cb021c3" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="15ab32f" c={c}>
        <Heading id="2f0383c4" cls="elementor-widget__width-initial" d={s.title} c={c} />
      </Box>
      <Box id="65976390" cls="e-flex e-con-boxed e-con e-child" c={c}>
        <Box id="2ceb5bda" cls="e-grid e-con-full elementor-hidden-mobile e-con e-child" c={c}>
          {s.photos.map((item, i) => {
            const id = PHOTOS_IDS[i]!;
            return (
              <Image key={id.photo} id={id.photo} eager={i < 3 ? 1 : 0} d={item.photo} c={c} />
            );
          })}
        </Box>
        <Box id="660dcf20" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" c={c}>
          {s.photos2.map((item, i) => {
            const id = PHOTOS_2_IDS[i]!;
            return (
              <Image key={id.photo} id={id.photo} d={item.photo} c={c} />
            );
          })}
        </Box>
        <Text id="60418fd3" d={s.text} c={c} />
      </Box>
      <Box id="31be3842" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="748633f9" cls="e-grid e-con-full e-con e-child" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c} />
            );
          })}
          <Box id="333ba4ca" settings='{"background_background":"classic"}' c={c}>
            <Counter id="60d6c8f7" d={s.counter} c={c} />
          </Box>
        </Box>
        <Box id="4cb9bfb6" cls="e-grid e-con-full e-con e-child" c={c}>
          <Box id="68c8299" settings='{"background_background":"classic"}' c={c}>
            <Counter id="33a66d6a" d={s.counter2} c={c} />
          </Box>
          {s.items2.map((item, i) => {
            const id = ITEMS_2_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c} />
            );
          })}
        </Box>
      </Box>
      <Box id="73807390" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="5edb5406" c={c}>
          <Box id="2a01ba71" c={c} />
          <Box id="118c2805" settings='{"background_background":"classic"}' c={c}>
            <Counter id="6a0e5a30" d={s.counter} c={c} />
          </Box>
        </Box>
        <Box id="6806608a" c={c}>
          <Box id="3a1ed1c1" c={c} />
        </Box>
        <Box id="59ee4fa1" c={c}>
          <Box id="1f053d84" settings='{"background_background":"classic"}' c={c}>
            <Counter id="5b338084" d={s.counter2} c={c} />
          </Box>
          <Box id="3e738eca" c={c} />
        </Box>
      </Box>
    </Box>
  );
}
