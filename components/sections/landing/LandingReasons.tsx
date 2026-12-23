// Four reasons to build an ADU (Elementor section of the city ad landing pages)
import { Box, Button, Heading, Image, Spacer, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ReasonsData } from '@/types/landingBlocks';

const ITEMS_IDS = [
  { box: 'fc81765', box2: '43c07bba', photo: '568e7e5b', title: '60ee7711', box3: '3b61520b', box4: '365aa3c7', spacer: '21aebdf2', title2: '25af155e', text: '740e645d' },
  { box: '48ea3b02', box2: '4c5d6f91', photo: '1a6f3b83', title: '83bc5c2', box3: '72ed7802', box4: '14b25022', spacer: '494ecca6', title2: '740d6a63', text: '335d52bd' },
  { box: '3bec5fd6', box2: '469f589', photo: 'f3dc6d', title: '5b075201', box3: '54affcc1', box4: '5c9fdfa6', spacer: '6c441ebd', title2: '9d9cc40', text: '69aee09f' },
  { box: '10612f6', box2: '21eb39a0', photo: '197fe98a', title: '1e18d5fa', box3: '4bf688dc', box4: '693b5e53', spacer: '200e02d0', title2: '68b2ad63', text: '5f600f08' },
] as const;

export default function LandingReasons({ s, c }: SectionProps<ReasonsData>) {
  return (
    <Box id="5a44d519" as="section" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="39734785" c={c}>
        <Box id="3cce1973" c={c}>
          <Heading id="6593e0ce" cls="elementor-widget__width-auto ikl-eyebrow" d={s.title} c={c} />
          <Heading id="14b47bd8" cls="elementor-hidden-mobile elementor-widget__width-initial" d={s.title2} c={c} />
          <Heading id="5ec3f97d" cls="elementor-hidden-desktop elementor-hidden-tablet" d={s.title3} c={c} />
          <Text id="1b71b088" cls="ikl-text elementor-hidden-mobile elementor-widget__width-initial" d={s.text} c={c} />
          <Text id="3b251fea" cls="ikl-text elementor-hidden-desktop elementor-hidden-tablet" d={s.text2} c={c} />
        </Box>
        <Box id="6c31d6f9" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} cls="e-con-full ikl-grow e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box2} settings='{"position":"relative"}' c={c}>
                  <Image id={id.photo} eager={i < 2 ? 1 : 0} d={item.photo} c={c} />
                  <Heading id={id.title} cls="elementor-widget__width-auto elementor-absolute" settings='{"_position":"absolute"}' d={item.title} c={c} />
                </Box>
                <Box id={id.box3} c={c}>
                  <Box id={id.box4} settings='{"background_background":"classic"}' c={c}>
                    <Spacer id={id.spacer} cls="elementor-widget__width-initial ikl-svg" d={item.spacer} c={c} />
                  </Box>
                  <Heading id={id.title2} d={item.title2} c={c} />
                  <Text id={id.text} cls="ikl-text" d={item.text} c={c} />
                </Box>
              </Box>
            );
          })}
        </Box>
        <Box id="472ae795" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
          <Text id="2dc816d5" cls="ikl-text elementor-widget__width-auto" d={s.text3} c={c} />
          <Button id="7c4acf1" cls="ikl-btn" d={s.button} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
