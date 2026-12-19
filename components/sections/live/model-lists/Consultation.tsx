// Elementor section 546a0ecf (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, HtmlBlock, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ConsultationData } from './types';

const ITEMS_IDS = [
  { box: '1bea9f0', photo: '1660e2e', eyebrow: '27382b14' },
  { box: '7789a37f', photo: '73c4071', eyebrow: '253f7176' },
  { box: '3065110f', photo: '6415782e', eyebrow: '3070aec9' },
  { box: '5e9da91e', photo: '2f12a150', eyebrow: '1649f99a' },
] as const;

export default function Consultation({ s, c }: SectionProps<ConsultationData>) {
  return (
    <Box id="546a0ecf" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="3ff796d5" cls="e-con-full adu-section-wrapper adu-consultation-section e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="266e5282" cls="e-con-full adu-consultation-section__text e-flex e-con e-child" c={c}>
          <HtmlBlock id="6c53fc50" d={s.html} c={c} />
          <Heading id="6d374a51" cls="adu-title adu-title--sm" d={s.title} c={c} />
          <Text id="746f1132" d={s.text} c={c} />
          <Box id="76e65294" cls="e-con-full adu-consultation-badges e-flex e-con e-child" c={c}>
            {s.items?.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} cls="e-con-full adu-consultation-badge e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
                  <Image id={id.photo} cls="adu-consultation-badge__icon" d={item.photo} c={c} />
                  <Text id={id.eyebrow} cls="adu-consultation-badge__label" d={item.eyebrow} c={c} />
                </Box>
              );
            })}
          </Box>
          <Text id="30d0a81b" cls="adu-consultation-section__note" d={s.text2} c={c} />
          <Button id="66923f37" cls="adu-consultation-cta" d={s.button} c={c} />
        </Box>
        <Box id="7379f11c" cls="e-con-full adu-consultation-section__media e-flex e-con e-child" c={c}>
          <Image id="b3052f0" d={s.photo} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
