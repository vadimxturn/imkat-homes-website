// Elementor section cf17734 (ADU design, engineering, permits and pre-construction). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Icon, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { IntroData } from './types';

const ITEMS_IDS = [
  { box: '35f9870', icon: '4c3388a', box2: '6ead459', title: '8e9fe94', text: '544b856' },
  { box: '4e29b80', icon: 'd4d40ce', box2: '2598ff7', title: 'db61d85', text: '8ce72ee' },
] as const;

const ITEMS_2_IDS = [
  { box: 'd613ebb', icon: '5a80a17', box2: '717855f', title: '2662641', text: 'a35a53e' },
  { box: '8ecaa21', icon: '7c1a28a', box2: '9b4b9ed', title: '6484ab0', text: 'ed3ed62' },
] as const;

export default function Intro({ s, c }: SectionProps<IntroData>) {
  return (
    <Box id="cf17734" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="de51810" c={c}>
        <Text id="a535aaf" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="7ad3460" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="109d7f9" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="377b700" c={c}>
        <Image id="a15fd26" eager={1} d={s.photo} c={c} />
        {s.text2 && (
          <Box id="605ddfe" settings='{"background_background":"classic","position":"absolute","animation":"fadeInUp"}' c={c}>
            <Text id="bf2782f" d={s.text2} c={c} />
          </Box>
        )}
        {s.photo2 && <Image id="ef59bf1" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" eager={1} d={s.photo2} c={c} />}
        {s.photo3 && <Image id="c71a7a7" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" eager={1} d={s.photo3} c={c} />}
      </Box>
      {s.items && (
        <Box id="a4e8efc" c={c}>
          <Box id="bd59b96" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                  <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                  <Box id={id.box2} c={c}>
                    <Heading id={id.title} d={item.title} c={c} />
                    <Text id={id.text} d={item.text} c={c} />
                  </Box>
                </Box>
              );
            })}
          </Box>
          {s.icon && (
            <Box id="21da08a" c={c}>
              <Box id="dd7f9f1" settings='{"background_background":"classic"}' c={c}>
                <Icon id="ac0812a" cls="elementor-view-default" d={s.icon} c={c} />
                {s.title2 && (
                  <Box id="3254e08" c={c}>
                    <Heading id="c3c88eb" d={s.title2} c={c} />
                    {s.text3 !== undefined && <Text id="026091e" d={s.text3} c={c} />}
                  </Box>
                )}
              </Box>
            </Box>
          )}
          {s.items2 && (
            <Box id="376d37e" c={c}>
              {s.items2.map((item, i) => {
                const id = ITEMS_2_IDS[i]!;
                return (
                  <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                    <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                    <Box id={id.box2} c={c}>
                      <Heading id={id.title} d={item.title} c={c} />
                      <Text id={id.text} d={item.text} c={c} />
                    </Box>
                  </Box>
                );
              })}
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}
