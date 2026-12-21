// Elementor section 4584e8dc (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { OverviewData } from './types';

export default function Overview({ s, c }: SectionProps<OverviewData>) {
  return (
    <Box id="4584e8dc" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="4fee85ad" cls="e-con-full adu-section-wrapper adu-intro-section e-flex e-con e-child" c={c}>
        <Box id="382367ab" cls="e-con-full adu-intro-section__heading e-flex e-con e-child" c={c}>
          <HtmlBlock id="7d3c1e61" d={s.html} c={c} />
          <Heading id="f057e3e" cls="adu-title adu-intro-section__title" d={s.title} c={c} />
        </Box>
        <Box id="74e1e746" cls="e-con-full adu-intro-section__body e-flex e-con e-child" c={c}>
          <Box id="367d30e4" cls="e-con-full adu-intro-section__text e-flex e-con e-child" c={c}>
            <Text id="14d40147" d={s.text} c={c} />
            <Box id="7c5b072a" cls="e-con-full adu-intro-section__callout e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
              <Box id="4c7cb6d5" cls="e-con-full adu-intro-section__callout-label e-flex e-con e-child" c={c}>
                <Image id="6bad3c90" cls="adu-intro-section__callout-icon" d={s.photo} c={c} />
                <Text id="37ce42b3" cls="adu-intro-section__callout-labeltext" d={s.text2} c={c} />
              </Box>
              <Text id="b89fd04" cls="adu-intro-section__callout-text" d={s.text3} c={c} />
            </Box>
            <Text id="34dc9f5c" d={s.text4} c={c} />
          </Box>
          <Box id="68b054b3" cls="e-con-full adu-intro-section__gallery e-flex e-con e-child" c={c}>
            <Box id="4e08d71f" cls="e-con-full adu-intro-section__gallery-main e-flex e-con e-child" c={c}>
              <Image id="7cbc3623" d={s.photo2} c={c} />
            </Box>
            <Box id="6f988351" cls="e-con-full adu-intro-section__gallery-row e-flex e-con e-child" c={c}>
              <Box id="15878606" c={c}>
                <Image id="2fb4877b" d={s.photo3} c={c} />
              </Box>
              <Box id="9249973" c={c}>
                <Image id="735f8594" d={s.photo4} c={c} />
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
