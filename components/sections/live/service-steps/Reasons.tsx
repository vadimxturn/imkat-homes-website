// Elementor section 7ac90bb (ADU design, engineering, permits and pre-construction). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ReasonsData } from './types';

const ITEMS_IDS = [
  { box: 'd791e57', box2: 'a581c7a', title: '9c078bd', text: '9864234' },
  { box: '881e6f1', box2: '64c12ee', title: 'bbd9dca', text: '9d4ade8' },
] as const;

export default function Reasons({ s, c }: SectionProps<ReasonsData>) {
  return (
    <Box id="7ac90bb" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="91e092e" c={c}>
        <Text id="5061a57" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="2ef173d" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title} c={c} />
        {s.title2 && <Heading id="6c9c521" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title2} c={c} />}
        <Text id="46fc107" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="105ca6f" c={c}>
        <Box id="a3fc2ca" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box2} c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                </Box>
              </Box>
            );
          })}
        </Box>
        <Box id="6f54b65" c={c}>
          <Box id="396172d" settings='{"background_background":"classic"}' c={c}>
            <Box id="46c902b" c={c}>
              <Heading id="a7fecfb" d={s.title3} c={c} />
              <Text id="df9f4e7" d={s.text2} c={c} />
            </Box>
            {s.photo && <Image id="ca2e556" cls="elementor-hidden-mobile" eager={1} d={s.photo} c={c} />}
            {s.photo2 && <Image id="2e2f73d" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.photo2} c={c} />}
          </Box>
          <Box id="70a9bcc" settings='{"background_background":"classic"}' c={c}>
            <Box id="ee8b7aa" c={c}>
              <Heading id="394e574" d={s.title4} c={c} />
              <Text id="cf8e9e3" d={s.text3} c={c} />
            </Box>
          </Box>
        </Box>
        {s.title5 && (
          <Box id="07895a6" c={c}>
            <Box id="e8a54dd" settings='{"background_background":"classic"}' c={c}>
              <Heading id="42c7579" d={s.title5} c={c} />
              {s.text4 !== undefined && <Text id="1f99a36" d={s.text4} c={c} />}
            </Box>
            {s.title6 && (
              <Box id="11b06e4" settings='{"background_background":"classic"}' c={c}>
                <Box id="c6c4495" c={c}>
                  <Heading id="f7b41a4" d={s.title6} c={c} />
                  {s.text5 !== undefined && <Text id="bb135f1" d={s.text5} c={c} />}
                </Box>
              </Box>
            )}
          </Box>
        )}
        {s.title7 && (
          <Box id="3eb6b4d" settings='{"background_background":"classic"}' c={c}>
            <Heading id="ac2e1d0" d={s.title7} c={c} />
            {s.text6 !== undefined && <Text id="ed8bbef" d={s.text6} c={c} />}
          </Box>
        )}
      </Box>
    </Box>
  );
}
