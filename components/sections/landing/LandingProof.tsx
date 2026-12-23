// The proof row under the hero: rating, badges, licence (Elementor section of the city ad landing pages)
import { Box, Divider, Heading, Image, Spacer, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ProofData } from '@/types/landingBlocks';

export default function LandingProof({ s, c }: SectionProps<ProofData>) {
  return (
    <Box id="63dead59" as="section" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="913c002" c={c}>
        <Box id="449408d6" cls="e-con-full ikl-hug e-flex e-con e-child" c={c}>
          <Box id="19444a7a" cls="e-con-full ikl-hug e-flex e-con e-child" c={c}>
            <Box id="6394e7fc" c={c}>
              <Heading id="7229b5ec" cls="elementor-widget__width-auto" d={s.title} c={c} />
              <Spacer id="6170032f" cls="elementor-widget__width-initial ikl-svg" d={s.spacer} c={c} />
            </Box>
            <Text id="21f6b0e9" cls="ikl-text" d={s.text} c={c} />
          </Box>
          <Divider id="4c1fbce0" cls="elementor-widget__width-auto ikl-vsep elementor-hidden-mobile elementor-widget-divider--view-line" d={s.divider} c={c} />
          <Box id="161ad208" cls="e-con-full ikl-hug e-flex e-con e-child" c={c}>
            <Image id="703f7eae" cls="elementor-widget__width-auto" eager={1} d={s.photo} c={c} />
            <Image id="39916d42" cls="elementor-widget__width-auto" eager={1} d={s.photo2} c={c} />
          </Box>
        </Box>
        <Divider id="791d695a" cls="elementor-widget__width-auto ikl-vsep elementor-hidden-mobile elementor-widget-divider--view-line" d={s.divider} c={c} />
        <Box id="3928e712" cls="e-con-full ikl-hug e-flex e-con e-child" c={c}>
          <Heading id="174b802f" d={s.title2} c={c} />
          <Text id="71c1340d" cls="ikl-text" d={s.text2} c={c} />
        </Box>
        <Divider id="3b3cea8d" cls="elementor-widget__width-auto ikl-vsep elementor-hidden-mobile elementor-widget-divider--view-line" d={s.divider} c={c} />
        <Box id="1df11694" cls="e-con-full ikl-hug e-flex e-con e-child" c={c}>
          <Heading id="7b3a48d9" d={s.title3} c={c} />
          <Text id="33c484fe" cls="ikl-text" d={s.text3} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
