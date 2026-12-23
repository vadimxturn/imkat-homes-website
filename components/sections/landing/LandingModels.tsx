// The most-loved models (Elementor section of the city ad landing pages)
import { Box, Button, Heading, HtmlBlock, Models, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ModelsBlockData } from '@/types/landingBlocks';

export default function LandingModels({ s, c }: SectionProps<ModelsBlockData>) {
  return (
    <Box id="7524d024" cls="e-con-full ikl-reuse-ed9fcfb e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="10c14c37" c={c}>
        <Box id="6454ff5f" cls="e-con-full ikl-hd e-flex e-con e-child" c={c}>
          {s.pill ? (
            <Text id="6576a212" cls="elementor-widget__width-auto ikl-eb" d={s.pill} c={c} />
          ) : (
            <Heading id="aa407cf" cls="elementor-widget__width-auto ikl-eyebrow" d={s.title} c={c} />
          )}
          <Heading id="6517606" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title2} c={c} />
          <Heading id="6a8f82c0" cls="elementor-widget__width-inherit elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-widescreen" d={s.title3} c={c} />
          <Text id="189f8a7a" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Models id="4034601a" d={s.models} c={c} />
        <Button id="742fc0d1" cls="elementor-align-stretch ikl-btn ikl-m-btn elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-widescreen" d={s.button} c={c} />
        <HtmlBlock id="6e799e65" cls="elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-widescreen" d={s.html} c={c} />
      </Box>
    </Box>
  );
}
