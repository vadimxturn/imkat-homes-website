// Elementor section 63b8a06 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Icon, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { AudienceScrollData } from './types';

const ITEMS_IDS = [
  { box: '658b4e6', box2: '3cc4b28', box3: '2ef4b4e', box4: '361cde4', title: '8a413f2', text: 'b660081', box5: 'f8a4058', icon: 'a75081d' },
  { box: '79ef9e4', box2: 'e57caa7', box3: 'c25f12b', box4: 'fd3e21b', title: 'bc88eb0', text: '8a83ab9', box5: 'aa8e053', icon: 'feb941b' },
] as const;

export default function AudienceScroll({ s, c }: SectionProps<AudienceScrollData>) {
  return (
    <Box id="63b8a06" cls="e-con-full mdw-horizontal-scroll elementor-hidden-mobile elementor-hidden-tablet e-flex e-con e-parent" c={c}>
      <Box id="81b601f" c={c}>
        <HtmlBlock id="2ad4ad9" d={s.html} c={c} />
        <Box id="8788f85" c={c}>
          <Box id="2866310" c={c}>
            <Box id="d72c00f" settings='{"background_background":"classic"}' c={c}>
              <Box id="af3378a" settings='{"background_background":"classic"}' c={c}>
                <Heading id="21e45eb" d={s.title} c={c} />
                <Text id="c2b05a9" d={s.text} c={c} />
                <Box id="30a873a" settings='{"background_background":"classic","position":"absolute"}' c={c}>
                  <Icon id="ce586c7" cls="elementor-view-default" d={s.icon} c={c} />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box id="c022b27" c={c}>
          <Box id="f2d923f" settings='{"background_background":"classic"}' c={c}>
            <Box id="d19675c" settings='{"background_background":"classic"}' c={c}>
              <Box id="db61a5f" settings='{"background_background":"classic"}' c={c}>
                <Heading id="3113207" d={s.title2} c={c} />
                <Text id="4970af4" d={s.text2} c={c} />
                <Box id="3051c89" settings='{"background_background":"classic","position":"absolute"}' c={c}>
                  <Icon id="3538149" cls="elementor-view-default" d={s.icon2} c={c} />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box id="0294440" c={c}>
          <Box id="48a786f" settings='{"background_background":"classic"}' c={c}>
            <Box id="1eb6fea" settings='{"background_background":"classic"}' c={c} />
          </Box>
        </Box>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box3} settings='{"background_background":"classic"}' c={c}>
                  <Box id={id.box4} settings='{"background_background":"classic"}' c={c}>
                    <Heading id={id.title} d={item.title} c={c} />
                    <Text id={id.text} d={item.text} c={c} />
                    <Box id={id.box5} settings='{"background_background":"classic","position":"absolute"}' c={c}>
                      <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
