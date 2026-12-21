// Elementor section 274d40ea (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BedroomComparisonData } from './types';

const ITEMS_IDS = [
  { box: '33f9e0cd', eyebrow: '30cfaf32', text: '1313ebaa' },
  { box: '1f8f39f3', eyebrow: '7bd31894', text: '4501a556' },
] as const;

export default function BedroomComparison({ s, c }: SectionProps<BedroomComparisonData>) {
  return (
    <Box id="274d40ea" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="a4f483f" cls="e-con-full adu-section-wrapper adu-compare-section e-flex e-con e-child" c={c}>
        <Box id="7c738fa9" cls="e-con-full adu-compare-section__heading e-flex e-con e-child" c={c}>
          <HtmlBlock id="71818abe" d={s.html} c={c} />
          <Heading id="49716f73" cls="adu-title" d={s.title} c={c} />
        </Box>
        <Box id="2baf1ea6" cls="e-con-full adu-compare-cards e-flex e-con e-child" c={c}>
          <Box id="5bc3807a" cls="e-con-full adu-compare-card e-flex e-con e-child" c={c}>
            <Box id="367be411" cls="e-con-full adu-compare-card__inner e-flex e-con e-child" c={c}>
              <Box id="15fdfb98" cls="e-con-full adu-compare-card__image e-flex e-con e-child" c={c}>
                <Image id="6e28e8a7" d={s.photo} c={c} />
                <HtmlBlock id="4149044c" d={s.html2} c={c} />
              </Box>
              <Box id="58d28bd9" cls="e-con-full adu-compare-card__body e-flex e-con e-child" c={c}>
                <Heading id="7f2fa163" cls="adu-compare-card__title" d={s.title2} c={c} />
                <Text id="78ed3f85" cls="adu-compare-card__text" d={s.text} c={c} />
                <Box id="6d8c88b9" cls="e-con-full adu-compare-card__stats elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" c={c}>
                  {s.text2 && (
                    <Box id="744bb8e4" cls="e-con-full adu-compare-stat e-flex e-con e-child" c={c}>
                      <Text id="213fbc82" cls="adu-compare-stat__value" d={s.text2} c={c} />
                      {s.text3 !== undefined && <Text id="385f8d10" cls="adu-compare-stat__label" d={s.text3} c={c} />}
                    </Box>
                  )}
                  <Box id="5f815a40" cls="e-con-full adu-compare-stat e-flex e-con e-child" c={c}>
                    <Text id="49bb8dad" cls="adu-compare-stat__value" d={s.text4} c={c} />
                    <Text id="76cd4bc7" cls="adu-compare-stat__label" d={s.text5} c={c} />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
          <Box id="2c642725" cls="e-con-full adu-compare-card adu-compare-card--featured e-flex e-con e-child" c={c}>
            <Box id="3e7935f4" cls="e-con-full adu-compare-card__inner e-flex e-con e-child" c={c}>
              <Box id="3a730fb1" cls="e-con-full adu-compare-card__image e-flex e-con e-child" c={c}>
                <Image id="4549674" d={s.photo2} c={c} />
                <HtmlBlock id="5512aea5" d={s.html3} c={c} />
              </Box>
              <Box id="50444e57" cls="e-con-full adu-compare-card__body e-flex e-con e-child" c={c}>
                <Heading id="13dfdf04" cls="adu-compare-card__title" d={s.title3} c={c} />
                <Text id="6b7a0faa" cls="adu-compare-card__text" d={s.text6} c={c} />
                <Box id="8873ab3" cls="e-con-full adu-compare-card__stats e-flex e-con e-child" c={c}>
                  {s.items.map((item, i) => {
                    const id = ITEMS_IDS[i]!;
                    return (
                      <Box key={id.box} id={id.box} cls="e-con-full adu-compare-stat e-flex e-con e-child" c={c}>
                        <Text id={id.eyebrow} cls="adu-compare-stat__value" d={item.eyebrow} c={c} />
                        <Text id={id.text} cls="adu-compare-stat__label" d={item.text} c={c} />
                      </Box>
                    );
                  })}
                </Box>
              </Box>
            </Box>
          </Box>
          <Box id="43d5a961" cls="e-con-full adu-compare-card e-flex e-con e-child" c={c}>
            <Box id="20e3c3cb" cls="e-con-full adu-compare-card__inner e-flex e-con e-child" c={c}>
              <Box id="7294e788" cls="e-con-full adu-compare-card__image e-flex e-con e-child" c={c}>
                <Image id="d4fe06e" d={s.photo3} c={c} />
                <HtmlBlock id="11e853db" d={s.html4} c={c} />
              </Box>
              <Box id="26dc7a07" cls="e-con-full adu-compare-card__body e-flex e-con e-child" c={c}>
                <Heading id="66a89ce7" cls="adu-compare-card__title" d={s.title4} c={c} />
                <Text id="4db1c0bd" cls="adu-compare-card__text" d={s.text7} c={c} />
                <Box id="737e9375" cls="e-con-full adu-compare-card__stats elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" c={c}>
                  {s.text8 && (
                    <Box id="637202b4" cls="e-con-full adu-compare-stat e-flex e-con e-child" c={c}>
                      <Text id="3e7b0af5" cls="adu-compare-stat__value" d={s.text8} c={c} />
                      {s.text3 !== undefined && <Text id="39964851" cls="adu-compare-stat__label" d={s.text3} c={c} />}
                    </Box>
                  )}
                  <Box id="76b1b389" cls="e-con-full adu-compare-stat e-flex e-con e-child" c={c}>
                    <Text id="107d1b71" cls="adu-compare-stat__value" d={s.text4} c={c} />
                    <Text id="287499bb" cls="adu-compare-stat__label" d={s.text5} c={c} />
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box id="9c85ede" cls="e-con-full adu-compare-note e-flex e-con e-child" c={c}>
          <Image id="3e7cb58c" cls="adu-compare-note__icon" d={s.photo4} c={c} />
          <Text id="145578a0" d={s.text9} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
