// Elementor section 706d503d (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PlanChooserData } from './types';

const ITEMS_IDS = [
  { box: '7bc7d2a0', photo: '1b78abea', eyebrow: '4bcbbbf9', text: '79c69e28', text2: '338a8117' },
  { box: '74867dea', photo: '5cd4aa54', eyebrow: '77a4e022', text: 'b2099f5', text2: '7b610bc2' },
  { box: '140cb46b', photo: '524caa33', eyebrow: '4125d3e3', text: '1d09d762', text2: '79d26d03' },
] as const;

export default function PlanChooser({ s, c }: SectionProps<PlanChooserData>) {
  return (
    <Box id="706d503d" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="252aa22a" settings='{"background_background":"classic"}' c={c}>
        <Box id="4fa0dc3b" cls="e-con-full adu-sqft-section e-flex e-con e-child" c={c}>
          <Box id="26611cfa" cls="e-con-full adu-sqft-section__inner e-flex e-con e-child" c={c}>
            <Box id="278c8309" cls="e-con-full adu-sqft-section__heading e-flex e-con e-child" c={c}>
              <HtmlBlock id="7ed50f7d" d={s.html} c={c} />
              <Heading id="472dfcf" cls="adu-title" d={s.title} c={c} />
              <Text id="39423698" d={s.text} c={c} />
            </Box>
            <Box id="6334f09c" cls="e-con-full adu-sqft-section__cards e-flex e-con e-child" c={c}>
              {s.items.map((item, i) => {
                const id = ITEMS_IDS[i]!;
                return (
                  <Box key={id.box} id={id.box} cls="e-con-full adu-sqft-card e-flex e-con e-child" c={c}>
                    <Image id={id.photo} cls="adu-sqft-card__icon" d={item.photo} c={c} />
                    <Text id={id.eyebrow} d={item.eyebrow} c={c} />
                    <Text id={id.text} d={item.text} c={c} />
                    <Text id={id.text2} d={item.text2} c={c} />
                  </Box>
                );
              })}
            </Box>
            <Box id="4a960430" cls="e-con-full adu-sqft-section__body e-flex e-con e-child" c={c}>
              <Text id="63997fd2" d={s.text2} c={c} />
              <Text id="36f8aef" d={s.text3} c={c} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
