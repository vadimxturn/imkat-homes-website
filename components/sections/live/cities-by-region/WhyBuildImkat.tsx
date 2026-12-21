// Elementor section 89ea3a1 (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Icon, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { WhyBuildImkatData } from './types';

const ITEMS_IDS = [
  { box: 'eb76761', title: 'df94295' },
  { box: 'a6ffd46', title: '9028c90' },
  { box: '94f052f', title: '826ba3e' },
  { box: '6874548', title: 'd0b0b4d' },
  { box: '2849710', title: 'acbaa0e' },
  { box: '070919e', title: 'f1691b0' },
] as const;

const ITEMS_2_IDS = [
  { box: 'dce663a', box2: 'a0aac4a', title: '2b627fe', box3: '6210dbb', icon: '3fc6cef', box4: '0384fac', icon2: '3f1802f', box5: '598545a', icon22: 'a20f63c', box6: '1bdd33c', icon23: '58ca11c', box7: '18b80dd', icon24: 'aa6c6d7' },
  { box: '79e4e23', box2: '0a30d60', title: '7036526', box3: '6578110', icon: 'b34e507', box4: 'be92ed5', icon2: '4ec72df', box5: '4365ccc', icon22: 'f4b0f3f', box6: '57868d0', icon23: '6303652', box7: '8e32d3e', icon24: '738a519' },
] as const;

const ITEMS_3_IDS = [
  { box: '08cb360', list: '1d6c59d' },
  { box: '0e047ad', list: 'e26a3a8' },
  { box: '2b938ae', list: '8e1dc48' },
  { box: 'f8732a0', list: 'ab0fde8' },
  { box: 'b8738dd', list: '4ca5b79' },
] as const;

export default function WhyBuildImkat({ s, c }: SectionProps<WhyBuildImkatData>) {
  return (
    <Box id="89ea3a1" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="2b9a9b3" c={c}>
        <Text id="97ede2d" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="e0b4290" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="a3af9fd" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="4433679" cls="e-con-full table-scroll-wrap elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" c={c}>
        <Box id="bc5a294" cls="e-con-full table-scroll-inner e-flex e-con e-child" c={c}>
          <Box id="4693b16" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                </Box>
              );
            })}
          </Box>
          {s.items2.map((item, i) => {
            const id = ITEMS_2_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                </Box>
                <Box id={id.box3} settings='{"background_background":"classic"}' c={c}>
                  <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                </Box>
                <Box id={id.box4} settings='{"background_background":"classic"}' c={c}>
                  <Icon id={id.icon2} cls="elementor-view-default" d={item.icon2} c={c} />
                </Box>
                <Box id={id.box5} settings='{"background_background":"classic"}' c={c}>
                  <Icon id={id.icon22} cls="elementor-view-default" d={item.icon2} c={c} />
                </Box>
                <Box id={id.box6} settings='{"background_background":"classic"}' c={c}>
                  <Icon id={id.icon23} cls="elementor-view-default" d={item.icon2} c={c} />
                </Box>
                <Box id={id.box7} settings='{"background_background":"classic"}' c={c}>
                  <Icon id={id.icon24} cls="elementor-view-default" d={item.icon2} c={c} />
                </Box>
              </Box>
            );
          })}
          <Box id="fb8157f" settings='{"background_background":"classic"}' c={c}>
            <Box id="ba8f342" c={c}>
              <Image id="b347569" d={s.photo} c={c} />
            </Box>
            {s.items3.map((item, i) => {
              const id = ITEMS_3_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <IconList id={id.list} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
      <Box id="f9fde5e" settings='{"background_background":"classic"}' c={c}>
        <Box id="d8e62b0" c={c}>
          <Heading id="d5cdc58" cls="elementor-widget__width-inherit" d={s.title2} c={c} />
        </Box>
        <Button id="a6bfef5" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-auto" d={s.button} c={c} />
        <Box id="1d207ac" c={c}>
          <Image id="bde73e1" cls="elementor-widget-mobile__width-initial" d={s.photo2} c={c} />
          <Text id="441578a" cls="elementor-widget-mobile__width-initial" d={s.text2} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
