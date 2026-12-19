// Elementor section b31bbdf (attached, detached and pool house ADUs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Icon, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PoolHouseUsesData } from './types';

const ITEMS_IDS = [
  { box: '95c6b85', box2: '6315c32', box3: 'e91a590', box4: '4e8fe9c', title: 'ca484cd', text: 'd0df80a', box5: '0e7aba2', icon: 'ed3d2a6' },
  { box: 'f9e2e5d', box2: '9f5ee93', box3: 'fed7913', box4: '3b7d82b', title: 'ebf5b25', text: 'ecc1827', box5: 'b434fb6', icon: '6ab00a6' },
] as const;

export default function PoolHouseUses({ s, c }: SectionProps<PoolHouseUsesData>) {
  return (
    <Box id="b31bbdf" cls="e-con-full mdw-horizontal-scroll elementor-hidden-mobile elementor-hidden-tablet e-flex e-con e-parent" c={c}>
      <Box id="f391fd5" c={c}>
        <HtmlBlock id="ec07db5" d={s.html} c={c} />
        <Box id="29bb706" c={c}>
          <Box id="b87ac90" c={c}>
            <Box id="8fcadbb" settings='{"background_background":"classic"}' c={c}>
              <Box id="be54d26" settings='{"background_background":"classic"}' c={c}>
                <Heading id="82e8bd6" d={s.title} c={c} />
                <Text id="e2ea63a" d={s.text} c={c} />
                <Box id="c967cf7" settings='{"background_background":"classic","position":"absolute"}' c={c}>
                  <Icon id="559c68f" cls="elementor-view-default" d={s.icon} c={c} />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box id="8dcadde" c={c}>
          <Box id="6e9c9db" settings='{"background_background":"classic"}' c={c}>
            <Box id="f35ebb1" settings='{"background_background":"classic"}' c={c}>
              <Box id="f7d97f6" settings='{"background_background":"classic"}' c={c}>
                <Heading id="39e31c7" d={s.title2} c={c} />
                <Text id="e999644" d={s.text2} c={c} />
                <Box id="cd5d0a3" settings='{"background_background":"classic","position":"absolute"}' c={c}>
                  <Icon id="3a876e3" cls="elementor-view-default" d={s.icon2} c={c} />
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box id="3b7f139" c={c}>
          <Box id="46c3129" settings='{"background_background":"classic"}' c={c}>
            <Box id="ad396ba" settings='{"background_background":"classic"}' c={c} />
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
