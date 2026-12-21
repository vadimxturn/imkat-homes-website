// Elementor section 6e2c9c1e (the home pages of the main site and Reno). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Image } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BenefitCardsData } from './types';

const TITLES_IDS = [
  { title: '24d7c347' },
  { title: '5c74908f' },
  { title: '36e2163e' },
] as const;

const TITLES_2_IDS = [
  { title: '35e90570' },
  { title: '232fd224' },
  { title: '1b8e8016' },
] as const;

export default function BenefitCards({ s, c }: SectionProps<BenefitCardsData>) {
  return (
    <Box id="6e2c9c1e" cls="e-con-full imkat-six-ways e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="dd8d874" cls="e-flex e-con-boxed e-con e-child" c={c}>
        <Box id="26ef285c" settings='{"background_background":"classic"}' c={c}>
          <Box id="58cfccac" settings='{"background_background":"classic"}' c={c} />
          <Heading id="62dbbedc" d={s.title} c={c} />
        </Box>
        <Heading id="72079095" cls="elementor-widget__width-inherit" d={s.title2} c={c} />
        <Heading id="6c7d012a" d={s.title3} c={c} />
      </Box>
      <Box id="299a4911" cls="e-flex e-con-boxed e-con e-child" c={c}>
        <Box id="7171cb78" c={c}>
          <Box id="ac8c996" cls="e-con-full imkat-sw-tile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="d0352b3" c={c}>
              {s.titles.map((item, i) => {
                const id = TITLES_IDS[i]!;
                return (
                  <Heading key={id.title} id={id.title} d={item.title} c={c} />
                );
              })}
            </Box>
            <Box id="64f77c5b" c={c}>
              <Heading id="65894e6e" cls="elementor-widget__width-initial" d={s.title4} c={c} />
            </Box>
            <Box id="3c67a9aa" settings='{"background_background":"classic","position":"absolute"}' c={c}>
              <Heading id="4e852d17" d={s.title5} c={c} />
            </Box>
          </Box>
          <Box id="3eb1c4de" cls="e-con-full imkat-sw-tile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            {s.titles2.map((item, i) => {
              const id = TITLES_2_IDS[i]!;
              return (
                <Heading key={id.title} id={id.title} d={item.title} c={c} />
              );
            })}
            <HtmlBlock id="22dfe0ec" cls="elementor-absolute elementor-widget__width-initial" settings='{"_position":"absolute"}' d={s.html} c={c} />
            <Box id="8a470fe" cls="e-con-full imkat-sw-dot e-flex e-con e-child" settings='{"background_background":"classic","position":"absolute"}' c={c} />
            <Box id="5369d5d6" settings='{"background_background":"classic","position":"absolute"}' c={c}>
              <Heading id="6fb9e909" d={s.title6} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="6d652257" c={c}>
          <Box id="6d819c1" cls="e-con-full imkat-sw-tile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="5112e342" settings='{"background_background":"classic"}' c={c}>
              <Heading id="239815c2" d={s.title7} c={c} />
            </Box>
            <Box id="698282d6" c={c}>
              <Heading id="34fd0c95" d={s.title8} c={c} />
              <Heading id="50f2d3a1" d={s.title9} c={c} />
            </Box>
          </Box>
          <Box id="29561e94" cls="e-con-full imkat-sw-tile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="e82a123" c={c}>
              <Heading id="77f0dea1" d={s.title10} c={c} />
              <Box id="4231562e" c={c}>
                <Heading id="5f1d27ca" d={s.title11} c={c} />
                <Heading id="7c7cf9f8" d={s.title12} c={c} />
              </Box>
              <Heading id="70f90ed6" d={s.title13} c={c} />
            </Box>
            <Image id="2acf3a9e" d={s.photo} c={c} />
          </Box>
          <Box id="471f582c" cls="e-con-full imkat-sw-tile e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Box id="567f2e16" c={c}>
              <Heading id="a6042c6" d={s.title14} c={c} />
              <Heading id="7ed41746" d={s.title15} c={c} />
            </Box>
            <Box id="76f25b1d" settings='{"background_background":"classic"}' c={c}>
              <Box id="1bacb837" c={c}>
                <Box id="23383508" settings='{"background_background":"classic"}' c={c} />
                <Heading id="68808d7b" d={s.title16} c={c} />
              </Box>
              <Box id="27b8b611" settings='{"background_background":"classic"}' c={c} />
              <Box id="7282a860" c={c}>
                <Box id="700a65d" settings='{"background_background":"classic"}' c={c} />
                <Heading id="35ff20c0" d={s.title17} c={c} />
              </Box>
              <Box id="78e71e67" settings='{"background_background":"classic"}' c={c} />
              <Box id="28d939d0" c={c}>
                <Box id="7f72c9b0" settings='{"background_background":"classic"}' c={c} />
                <Heading id="3dac49d5" d={s.title18} c={c} />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
