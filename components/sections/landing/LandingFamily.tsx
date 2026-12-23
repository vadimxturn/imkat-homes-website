// The family behind IMKAT (Elementor section of the city ad landing pages)
import { Box, Button, Heading, Icon, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FamilyData } from '@/types/landingBlocks';

const ITEMS_IDS = [
  { box: '531b35c8', box2: '47b4568a', icon: '4443124', title: '6abbb780', text: '60968d5b', box3: '6bfe9ba1', icon2: '8557a6c', title2: '44c63ac8', text2: '51fd60d2' },
  { box: '666a4725', box2: '46d610f6', icon: '96e14c7', title: '11c6561f', text: '2ae7637d', box3: '197d6c42', icon2: '9fed64b', title2: '629b10a4', text2: '1998879b' },
] as const;

export default function LandingFamily({ s, c }: SectionProps<FamilyData>) {
  return (
    <Box id="681ad366" as="section" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="358d0d5a" c={c}>
        <Box id="7539c0be" settings='{"position":"relative","background_background":"classic"}' c={c}>
          <Heading id="79f1291d" cls="elementor-widget__width-auto elementor-absolute elementor-hidden-mobile" settings='{"_position":"absolute"}' d={s.title} c={c} />
        </Box>
        <Box id="5613092f" cls="e-con-full ikl-grow e-flex e-con e-child" c={c}>
          <Heading id="6833e464" cls="elementor-widget__width-auto ikl-eyebrow" d={s.title2} c={c} />
          <Heading id="5d1c51c1" d={s.title3} c={c} />
          <Text id="204d2a38" cls="ikl-text elementor-hidden-mobile" d={s.text} c={c} />
          <Text id="4cfe482b" cls="ikl-text elementor-hidden-desktop elementor-hidden-tablet" d={s.text2} c={c} />
          <Box id="514a438e" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <Box id={id.box2} cls="e-con-full ikl-grow e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
                    <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                    <Heading id={id.title} d={item.title} c={c} />
                    <Text id={id.text} cls="ikl-text" d={item.text} c={c} />
                  </Box>
                  <Box id={id.box3} cls="e-con-full ikl-grow e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
                    <Icon id={id.icon2} cls="elementor-view-default" d={item.icon2} c={c} />
                    <Heading id={id.title2} d={item.title2} c={c} />
                    <Text id={id.text2} cls="ikl-text" d={item.text2} c={c} />
                  </Box>
                </Box>
              );
            })}
          </Box>
          <Button id="714bf669" cls="ikl-btn elementor-mobile-align-justify elementor-widget-mobile__width-initial" d={s.button} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
