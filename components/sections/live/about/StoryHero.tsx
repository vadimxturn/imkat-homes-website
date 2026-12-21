// Elementor section 5503c60 (about us). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Counter, Heading, Icon, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { StoryHeroData } from './types';

const COUNTERS_IDS = [
  { counter: 'c81bea4' },
  { counter: 'a5e1d58' },
  { counter: '6ffd045' },
] as const;

export default function StoryHero({ s, c }: SectionProps<StoryHeroData>) {
  return (
    <Box id="5503c60" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="3456dcc" c={c}>
        <Heading id="09295fe" d={s.title} c={c} />
        <Text id="34e07aa" d={s.text} c={c} />
      </Box>
      <Box id="b595f8f" c={c}>
        <Box id="f989cdd" settings='{"background_background":"classic"}' c={c}>
          <Text id="56b99f6" d={s.text2} c={c} />
          <Heading id="ffb8e5d" d={s.title2} c={c} />
          <Text id="057738e" d={s.text3} c={c} />
        </Box>
        <Box id="0764aa6" c={c}>
          <Box id="02f26fa" settings='{"background_background":"classic"}' c={c}>
            <Text id="7c26148" cls="elementor-hidden-mobile" d={s.text4} c={c} />
            <Box id="a3eb4ce" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" c={c}>
              <Heading id="8fa36c2" d={s.title3} c={c} />
              <Heading id="cbf2d70" d={s.title4} c={c} />
            </Box>
            <Text id="43685b2" d={s.text5} c={c} />
            <Box id="5d11e23" c={c}>
              <Box id="6305f02" c={c}>
                <Text id="b36e994" d={s.text6} c={c} />
              </Box>
            </Box>
          </Box>
          <Box id="e024c99" settings='{"background_background":"classic"}' c={c}>
            <Box id="1401292" settings='{"background_background":"classic"}' c={c}>
              <Image id="4f2b6c0" eager={1} d={s.photo} c={c} />
              <IconList id="eb38b4d" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="8deb502" c={c}>
          <Box id="9e57267" settings='{"background_background":"classic"}' c={c}>
            <Box id="44fe9ca" settings='{"background_background":"classic"}' c={c}>
              <Text id="231d811" d={s.text7} c={c} />
              <Icon id="fa04a41" cls="elementor-view-default" d={s.icon} c={c} />
            </Box>
          </Box>
          <Box id="12668a6" settings='{"background_background":"classic"}' c={c}>
            {s.counters.map((item, i) => {
              const id = COUNTERS_IDS[i]!;
              return (
                <Counter key={id.counter} id={id.counter} d={item.counter} c={c} />
              );
            })}
          </Box>
        </Box>
      </Box>
      <Box id="3b0822a" settings='{"background_background":"classic","position":"absolute"}' c={c} />
    </Box>
  );
}
