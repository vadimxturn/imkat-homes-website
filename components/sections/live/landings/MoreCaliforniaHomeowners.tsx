// Elementor section 1920881 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Icon, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { MoreCaliforniaHomeownersData } from './types';

export default function MoreCaliforniaHomeowners({ s, c }: SectionProps<MoreCaliforniaHomeownersData>) {
  return (
    <Box id="1920881" cls="e-con-full e-flex e-con e-parent" settings='{"animation_mobile":"none"}' c={c}>
      <Box id="4a0fd9e" c={c}>
        <Heading id="1ab1a09" d={s.title} c={c} />
        <Text id="6b6e927" d={s.text} c={c} />
      </Box>
      <Box id="b987c79" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
        <Image id="20a9a5e" eager={1} d={s.photo} c={c} />
      </Box>
      <Box id="bf58b44" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c} />
      <Box id="f95094c" c={c}>
        <HtmlBlock id="a291afc" d={s.html} c={c} />
        <Box id="2acab6e" c={c}>
          <Box id="c920048" settings='{"animation":"fadeInUp","animation_delay":100}' c={c}>
            <Icon id="5166936" cls="elementor-widget-mobile__width-initial elementor-view-default" d={s.icon} c={c} />
            <Text id="3bbcf60" cls="elementor-widget-mobile__width-initial" d={s.text2} c={c} />
          </Box>
          <Box id="501f635" settings='{"animation":"fadeInUp","animation_delay":300}' c={c}>
            <Icon id="d27ac37" cls="elementor-widget-mobile__width-initial elementor-view-default" d={s.icon} c={c} />
            <Text id="501bc5a" cls="elementor-widget-mobile__width-initial" d={s.text3} c={c} />
          </Box>
          <Box id="e8f3c4d" settings='{"animation":"fadeInUp","animation_delay":600}' c={c}>
            <Icon id="42a00df" cls="elementor-widget-mobile__width-initial elementor-view-default" d={s.icon} c={c} />
            <Text id="95ccc87" cls="elementor-widget-mobile__width-initial" d={s.text4} c={c} />
          </Box>
          <Box id="1bc7f59" settings='{"animation":"fadeInUp","animation_delay":900}' c={c}>
            <Icon id="f286b2f" cls="elementor-widget-mobile__width-initial elementor-view-default" d={s.icon} c={c} />
            <Text id="78b5492" cls="elementor-widget-mobile__width-initial" d={s.text5} c={c} />
          </Box>
          <Box id="b777d27" settings='{"animation":"fadeInUp","animation_delay":1200}' c={c}>
            <Icon id="26f3f5d" cls="elementor-widget-mobile__width-initial elementor-view-default" d={s.icon} c={c} />
            <Text id="e1366ce" cls="elementor-widget-mobile__width-initial" d={s.text6} c={c} />
          </Box>
          <Box id="290587d" settings='{"animation":"fadeInUp","animation_delay":1500}' c={c}>
            <Icon id="95020ab" cls="elementor-widget-mobile__width-initial elementor-view-default" d={s.icon} c={c} />
            <Text id="cec57ae" cls="elementor-widget-mobile__width-initial" d={s.text7} c={c} />
          </Box>
        </Box>
        <HtmlBlock id="d5bcbd1" cls="elementor-hidden-mobile" d={s.html2} c={c} />
        <Text id="763a88d" cls="elementor-widget__width-initial" d={s.text8} c={c} />
      </Box>
      <Image id="274d910" d={s.photo2} c={c} />
      <Box id="07866ca" c={c}>
        <IconBox id="6890b89" cls="elementor-widget__width-initial elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card} c={c} />
        <IconBox id="fe16172" cls="elementor-widget__width-initial elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card2} c={c} />
        <IconBox id="a4f8f46" cls="elementor-widget__width-initial elementor-hidden-tablet elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card3} c={c} />
        <IconBox id="1632329" cls="elementor-widget__width-initial elementor-hidden-tablet elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card4} c={c} />
      </Box>
      <Box id="f091d28" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-mobile e-flex e-con e-child" c={c}>
        <IconBox id="a6dac48" cls="elementor-widget__width-initial elementor-hidden-tablet elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card5} c={c} />
        <IconBox id="e3623d6" cls="elementor-widget__width-initial elementor-hidden-tablet elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card6} c={c} />
        <IconBox id="1fb4c8b" cls="elementor-widget__width-initial elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card3} c={c} />
        <IconBox id="1ea62dc" cls="elementor-widget__width-initial elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={s.card4} c={c} />
      </Box>
    </Box>
  );
}
