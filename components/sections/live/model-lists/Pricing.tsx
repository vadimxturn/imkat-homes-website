// Elementor section 47d6fbf6 (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PricingData } from './types';

const ITEMS_IDS = [
  { box: '31596551', photo: '3265b084', eyebrow: '736e4e90' },
  { box: '35057284', photo: '195c6973', eyebrow: '22c811bc' },
  { box: '15030836', photo: '3b404011', eyebrow: '3f8aa2f8' },
] as const;

export default function Pricing({ s, c }: SectionProps<PricingData>) {
  return (
    <Box id="47d6fbf6" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="da53610" cls="e-con-full adu-section-wrapper adu-pricing-section e-flex e-con e-child" c={c}>
        <Box id="10c9c71b" cls="e-con-full adu-pricing-section__heading e-flex e-con e-child" c={c}>
          <HtmlBlock id="119c0b37" d={s.html} c={c} />
          <Heading id="89b96a9" cls="adu-title" d={s.title} c={c} />
        </Box>
        <Box id="650ce057" cls="e-con-full adu-pricing-summary e-flex e-con e-child" c={c}>
          <Box id="6aa5cb4f" cls="e-con-full adu-pricing-summary__box e-flex e-con e-child" c={c}>
            <Text id="4a20f8c3" cls="adu-pricing-summary__price" d={s.text} c={c} />
            <Text id="5d9c23e2" cls="adu-pricing-summary__caption" d={s.text2} c={c} />
          </Box>
          <Text id="670522ac" cls="adu-pricing-summary__text" d={s.text3} c={c} />
        </Box>
        <Box id="1a1a3063" cls="e-con-full adu-pricing-lenders e-flex e-con e-child" c={c}>
          <Text id="6fdd65f6" cls="adu-pricing-lenders__title" d={s.text4} c={c} />
          <Box id="623e134a" cls="e-con-full adu-pricing-lenders__grid e-flex e-con e-child" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} cls="e-con-full adu-pricing-lender-card e-flex e-con e-child" c={c}>
                  <Image id={id.photo} cls="adu-pricing-lender-card__icon" d={item.photo} c={c} />
                  <Text id={id.eyebrow} cls="adu-pricing-lender-card__label" d={item.eyebrow} c={c} />
                </Box>
              );
            })}
          </Box>
        </Box>
        <Box id="4a67dfa4" cls="e-con-full adu-pricing-note e-flex e-con e-child" c={c}>
          <Image id="6a464b34" cls="adu-pricing-note__icon" d={s.photo} c={c} />
          <Text id="71e50a67" d={s.text5} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
