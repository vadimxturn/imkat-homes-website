// The closing call for a free estimate (Elementor section of the city ad landing pages)
import { Box, Button, Divider, Heading, Spacer, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { EstimateData } from '@/types/landingBlocks';

export default function LandingEstimate({ s, c }: SectionProps<EstimateData>) {
  return (
    <Box id="2b0e2e30" as="section" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="5c018327" c={c}>
        <Heading id="6af40626" cls="elementor-widget__width-auto ikl-eyebrow ikl-eyebrow--dark" d={s.title} c={c} />
        <Heading id="56036f9b" d={s.title2} c={c} />
        <Text id="7613fa2f" cls="ikl-text elementor-hidden-mobile elementor-widget__width-initial" d={s.text} c={c} />
        <Text id="793e3e5f" cls="ikl-text elementor-hidden-desktop elementor-hidden-tablet" d={s.text2} c={c} />
        <Button id="5e07ec85" cls="ikl-btn elementor-mobile-align-justify elementor-widget-mobile__width-initial elementor-align-center" d={s.button} c={c} />
        <Box id="49b3417e" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
          <Spacer id="2c0fbf3c" cls="elementor-widget__width-initial ikl-svg" d={s.spacer} c={c} />
          <Heading id="3bef6ea" cls="elementor-widget__width-auto" d={s.title3} c={c} />
          <Divider id="4f6975aa" cls="elementor-widget__width-auto ikl-vsep elementor-widget-divider--view-line" d={s.divider} c={c} />
          <Heading id="5af769c" cls="elementor-widget__width-auto" d={s.title4} c={c} />
          <Divider id="2cbf0331" cls="elementor-widget__width-auto ikl-vsep elementor-widget-divider--view-line" d={s.divider} c={c} />
          <Heading id="4858bf22" cls="elementor-widget__width-auto" d={s.title5} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
