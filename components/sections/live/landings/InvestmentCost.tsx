// Elementor section 8f3ed99 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Icon, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { InvestmentCostData } from './types';

export default function InvestmentCost({ s, c }: SectionProps<InvestmentCostData>) {
  return (
    <Box id="8f3ed99" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="d6d00a4" c={c}>
        <HtmlBlock id="4060eca" d={s.html} c={c} />
      </Box>
      <Box id="a14874b" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
        <Image id="314af87" eager={1} d={s.photo} c={c} />
        <Box id="7c0c99a" settings='{"background_background":"classic","position":"absolute","animation":"fadeInUp"}' c={c}>
          <Text id="f4bd558" d={s.eyebrow} c={c} />
        </Box>
      </Box>
      <Box id="dcb3683" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="10bf3af" settings='{"background_background":"classic","position":"absolute","animation_mobile":"fadeInUp"}' c={c}>
          <Text id="ebb8489" d={s.eyebrow} c={c} />
        </Box>
      </Box>
      <Box id="1826256" c={c}>
        <Box id="e9e709f" settings='{"animation":"fadeInUp","animation_delay":100}' c={c}>
          <Icon id="e830805" cls="elementor-widget-mobile__width-initial elementor-view-default" d={s.icon} c={c} />
          <Text id="b8d68f7" cls="elementor-widget-mobile__width-initial" d={s.text} c={c} />
        </Box>
        <Box id="1ea0f9d" settings='{"animation":"fadeInUp","animation_delay":300}' c={c}>
          <Icon id="73c0863" cls="elementor-widget-mobile__width-initial elementor-view-default" d={s.icon} c={c} />
          <Text id="527369b" cls="elementor-widget-mobile__width-initial" d={s.text2} c={c} />
        </Box>
        <Box id="1d0b2da" settings='{"animation":"fadeInUp","animation_delay":600}' c={c}>
          <Icon id="2b1e2bb" cls="elementor-widget-mobile__width-initial elementor-view-default" d={s.icon} c={c} />
          <Text id="1160204" cls="elementor-widget-mobile__width-initial" d={s.text3} c={c} />
        </Box>
      </Box>
      <Box id="5fb889b" c={c}>
        <HtmlBlock id="2b22e51" d={s.html2} c={c} />
        <Heading id="2323b72" cls="elementor-widget__width-initial elementor-hidden-mobile" d={s.title} c={c} />
        <Text id="f52f49a" cls="elementor-widget__width-initial" d={s.text4} c={c} />
      </Box>
      <Image id="aff13e6" cls="elementor-hidden-mobile" eager={1} d={s.photo2} c={c} />
      <Image id="33fac9e" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.photo3} c={c} />
      <Box id="87842c5" c={c}>
        <IconBox id="68e19c5" cls="elementor-widget__width-initial elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card} c={c} />
        <IconBox id="837c41a" cls="elementor-widget__width-initial elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card2} c={c} />
        <IconBox id="a09a490" cls="elementor-widget__width-initial elementor-hidden-tablet elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card3} c={c} />
        <IconBox id="2858e5a" cls="elementor-widget__width-initial elementor-hidden-tablet elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card4} c={c} />
      </Box>
      <Box id="c4ef362" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-mobile e-flex e-con e-child" c={c}>
        <IconBox id="50c677e" cls="elementor-widget__width-initial elementor-hidden-tablet elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card} c={c} />
        <IconBox id="f8544ad" cls="elementor-widget__width-initial elementor-hidden-tablet elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card2} c={c} />
        <IconBox id="7670a3b" cls="elementor-widget__width-initial elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card3} c={c} />
        <IconBox id="2dff2b4" cls="elementor-widget__width-initial elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card4} c={c} />
      </Box>
    </Box>
  );
}
