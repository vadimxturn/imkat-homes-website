// Elementor section 1cb001c0 (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { TwoBathPlansData } from './types';

const ITEMS_IDS = [
  { box: '64825c2f', photo: 'b125f23', eyebrow: '76239250' },
  { box: '13e2db88', photo: 'f375619', eyebrow: '43f7cfa2' },
  { box: '356994cb', photo: '5d3cd628', eyebrow: '6fe1acd1' },
] as const;

export default function TwoBathPlans({ s, c }: SectionProps<TwoBathPlansData>) {
  return (
    <Box id="1cb001c0" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="101619b4" cls="e-con-full adu-section-wrapper adu-twobath-section e-flex e-con e-child" c={c}>
        <Box id="9336193" cls="e-con-full adu-twobath-section__text e-flex e-con e-child" c={c}>
          <Box id="1b1ed127" cls="e-con-full adu-twobath-section__heading e-flex e-con e-child" c={c}>
            <HtmlBlock id="d54692" d={s.html} c={c} />
            <Heading id="37d0065a" cls="adu-title adu-twobath-section__title" d={s.title} c={c} />
          </Box>
          <Text id="ce381b8" d={s.text} c={c} />
          <Box id="3cde6867" cls="e-con-full adu-twobath-section__list e-flex e-con e-child" c={c}>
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
          <Text id="30200a17" d={s.text2} c={c} />
        </Box>
        <Box id="763d1009" cls="e-con-full adu-twobath-section__media e-flex e-con e-child" c={c}>
          <Box id="78de14d9" cls="e-con-full adu-twobath-section__image e-flex e-con e-child" c={c}>
            <Image id="3d408bea" d={s.photo} c={c} />
          </Box>
          <Box id="53ba89c9" cls="e-con-full adu-twobath-quote e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
            <Image id="11809270" cls="adu-twobath-quote__icon" d={s.photo2} c={c} />
            <Text id="6b705061" cls="adu-twobath-quote__text" d={s.text3} c={c} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
