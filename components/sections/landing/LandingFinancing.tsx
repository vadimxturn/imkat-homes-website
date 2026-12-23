// Financing through lenders (Elementor section of the city ad landing pages)
import { Box, Button, Heading, Spacer, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FinancingData } from '@/types/landingBlocks';

const ITEMS_IDS = [
  { box: '3aecdd3f', box2: '5c6510d9', box3: '4a218375', spacer: '2e1690a', title: '2611c31e', box4: '1638216f', box5: '58664d77', spacer2: '5383bf88', title2: '727517b3' },
  { box: '4d0bc730', box2: '2c7d14b6', box3: '4f78f225', spacer: '1053d304', title: '2c37a6ce', box4: '1e35c6d7', box5: '8cbfca4', spacer2: '77e6faa1', title2: '70a24908' },
] as const;

export default function LandingFinancing({ s, c }: SectionProps<FinancingData>) {
  return (
    <Box id="7492f9ab" as="section" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="27b68ec3" c={c}>
        <Box id="78b4e121" settings='{"background_background":"classic"}' c={c}>
          <Box id="5356ce52" cls="e-con-full ikl-grow e-flex e-con e-child" c={c}>
            <Heading id="48f7d73e" cls="elementor-widget__width-auto ikl-eyebrow ikl-eyebrow--dark" d={s.title} c={c} />
            <Heading id="702b4899" cls="elementor-hidden-mobile" d={s.title2} c={c} />
            <Heading id="784012e8" cls="elementor-hidden-desktop elementor-hidden-tablet" d={s.title3} c={c} />
            <Text id="2b6d77dd" cls="ikl-text elementor-hidden-mobile" d={s.text} c={c} />
            <Text id="72897094" cls="ikl-text elementor-hidden-desktop elementor-hidden-tablet" d={s.text2} c={c} />
            <Box id="1a2d913a" c={c}>
              {s.items.map((item, i) => {
                const id = ITEMS_IDS[i]!;
                return (
                  <Box key={id.box} id={id.box} c={c}>
                    <Box id={id.box2} cls="e-con-full ikl-grow e-flex e-con e-child" c={c}>
                      <Box id={id.box3} settings='{"background_background":"classic"}' c={c}>
                        <Spacer id={id.spacer} cls="elementor-widget__width-initial ikl-svg" d={item.spacer} c={c} />
                      </Box>
                      <Heading id={id.title} d={item.title} c={c} />
                    </Box>
                    <Box id={id.box4} cls="e-con-full ikl-grow e-flex e-con e-child" c={c}>
                      <Box id={id.box5} settings='{"background_background":"classic"}' c={c}>
                        <Spacer id={id.spacer2} cls="elementor-widget__width-initial ikl-svg" d={item.spacer} c={c} />
                      </Box>
                      <Heading id={id.title2} d={item.title2} c={c} />
                    </Box>
                  </Box>
                );
              })}
            </Box>
            <Box id="73ba9f9e" c={c}>
              <Button id="2bdf61a7" cls="ikl-btn elementor-mobile-align-justify elementor-widget-mobile__width-initial" d={s.button} c={c} />
              <Text id="6a7aad2a" cls="ikl-text elementor-hidden-mobile" d={s.text3} c={c} />
              <Text id="464f50b2" cls="ikl-text elementor-hidden-desktop elementor-hidden-tablet" d={s.text4} c={c} />
            </Box>
          </Box>
          <Box id="71e34e27" settings='{"background_background":"classic"}' c={c} />
        </Box>
      </Box>
    </Box>
  );
}
