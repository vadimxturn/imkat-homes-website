// Elementor section 27a8db40 (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { IncludedListData } from './types';

const ITEMS_IDS = [
  { box: '489c8ab4', photo: '738892d0', title: '751e87f8', text: '313ca934' },
  { box: '2853949f', photo: '79b10a75', title: '6f2fa997', text: '3a87a8c5' },
  { box: '207a7934', photo: '3d90e154', title: '39c1b6dd', text: '2fe39132' },
  { box: '5f9caf8e', photo: '3655d1a7', title: '43289953', text: '1bafe071' },
  { box: '5bfc17a7', photo: '6e3aff6f', title: '4289093d', text: '5143f63f' },
  { box: '32cd93c8', photo: '374b86f3', title: '535a507', text: '227fed59' },
] as const;

export default function IncludedList({ s, c }: SectionProps<IncludedListData>) {
  return (
    <Box id="27a8db40" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="14d66aea" cls="e-con-full adu-section-wrapper adu-features-section e-flex e-con e-child" c={c}>
        <Box id="bbc0b26" cls="e-con-full adu-features-section__heading e-flex e-con e-child" c={c}>
          <HtmlBlock id="6d1756" d={s.html} c={c} />
          <Heading id="7102dec4" cls="adu-title adu-features-section__title" d={s.title} c={c} />
          <Text id="25d9a6" d={s.text} c={c} />
        </Box>
        <Box id="3b5fa305" cls="e-con-full adu-features-grid e-flex e-con e-child" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} cls="e-con-full adu-feature-item e-flex e-con e-child" c={c}>
                <Image id={id.photo} cls="adu-feature-item__icon" d={item.photo} c={c} />
                <Heading id={id.title} cls="adu-feature-item__title" d={item.title} c={c} />
                <Text id={id.text} cls="adu-feature-item__text" d={item.text} c={c} />
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
