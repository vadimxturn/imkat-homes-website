// Elementor section 3548dde (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Calculator, Heading, Icon, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { DesignedAroundSpaceData } from './types';

const ITEMS_IDS = [
  { box: '7bd40c1', icon: 'fc5d107', box2: '12716f2', title: 'd66d0e7', text: 'cd0e8c1' },
  { box: '899e6f2', icon: '7894747', box2: '7937491', title: '4ed5229', text: '5c8bbad' },
  { box: 'cc64afb', icon: '055e372', box2: 'bd5eece', title: '64469bb', text: '70d5b55' },
] as const;

export default function DesignedAroundSpace({ s, c }: SectionProps<DesignedAroundSpaceData>) {
  return (
    <Box id="3548dde" cls="e-con-full e-flex e-con e-parent" settings='{"animation_mobile":"none"}' anchor="income-potential" c={c}>
      <Box id="3cff134" c={c}>
        <Text id="e18f21d" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="c51eec3" cls="elementor-widget__width-inherit elementor-widget-mobile__width-inherit" d={s.title} c={c} />
        <Text id="c9c4ffd" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="bdbcb76" c={c}>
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
      <Box id="a9808f7" c={c}>
        <Heading id="fd89284" cls="elementor-hidden-tablet elementor-hidden-mobile" d={s.title2} c={c} />
        <Heading id="c1cf7f2" cls="elementor-hidden-widescreen elementor-hidden-desktop" d={s.title2} c={c} />
      </Box>
      <Box id="787876f" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" c={c}>
        <Text id="1933b64" d={s.text2} c={c} />
        <Image id="fb26f33" cls="float-image" d={s.photo} c={c} />
      </Box>
      <Calculator id="471a3b4" d={s.calculator} c={c} />
    </Box>
  );
}
