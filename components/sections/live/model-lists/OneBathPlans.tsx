// Elementor section 4eb64e6e (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { OneBathPlansData } from './types';

const TEXTS_IDS = [
  { eyebrow: '3f762af1' },
  { eyebrow: '6b2c8166' },
  { eyebrow: '5d3c4f29' },
] as const;

const ITEMS_IDS = [
  { box: '274b8a78', photo: '70243c81', eyebrow: '6d607816' },
  { box: '332293dd', photo: '2e445e44', eyebrow: 'facdba2' },
  { box: '568f6869', photo: '5f724c47', eyebrow: '16140da1' },
] as const;

export default function OneBathPlans({ s, c }: SectionProps<OneBathPlansData>) {
  return (
    <Box id="4eb64e6e" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="4f9e8eb2" cls="e-con-full adu-section-wrapper adu-planshowcase e-flex e-con e-child" c={c}>
        <Box id="613b80dd" cls="e-con-full adu-planshowcase__media e-flex e-con e-child" c={c}>
          <Box id="18479820" cls="e-con-full adu-planshowcase__image e-flex e-con e-child" c={c}>
            <Image id="7bfc325a" d={s.photo} c={c} />
          </Box>
        </Box>
        <Box id="d5ce2d6" cls="e-con-full adu-planshowcase__text e-flex e-con e-child" c={c}>
          <Box id="6b982c8d" cls="e-con-full adu-planshowcase__heading e-flex e-con e-child" c={c}>
            <HtmlBlock id="28411409" d={s.html} c={c} />
            <Heading id="1af2e70a" cls="adu-title adu-planshowcase__title" d={s.title} c={c} />
          </Box>
          {s.texts.map((item, i) => {
            const id = TEXTS_IDS[i]!;
            return (
              <Text key={id.eyebrow} id={id.eyebrow} d={item.eyebrow} c={c} />
            );
          })}
          <Box id="299937bd" cls="e-con-full adu-planshowcase__list e-flex e-con e-child" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} cls="e-con-full adu-twobath-check e-flex e-con e-child" c={c}>
                  <Image id={id.photo} cls="adu-twobath-check__icon" d={item.photo} c={c} />
                  <Text id={id.eyebrow} cls="adu-twobath-check__text" d={item.eyebrow} c={c} />
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
