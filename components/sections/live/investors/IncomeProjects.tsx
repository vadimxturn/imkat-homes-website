// Elementor section 9715174 (ADUs for investors). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Icon, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { IncomeProjectsData } from './types';

const ITEMS_IDS = [
  { box: 'e83c089', box2: 'bf9fc7c', box3: '12f62f3', title: 'c622f43', box4: 'b7b6f07', icon: '35934e8', title2: '8eaa451', text: '80852ba', box5: 'bd90f5f', box6: '2059107', box7: 'f6a3093', icon2: 'd0d21e0', title3: '01b2aa7', text2: '4be499c', box8: '3e79b6e', icon3: '6501bb1', title4: '906ee71', text3: '5012fe3', box9: '91d22fb', box10: '26b7c5e', icon4: '9d6e701', title5: '3bd0a3f', text4: '5d8a4d8', box11: 'a4baa8e', icon5: 'dabb852', title6: 'a11c349', text5: '63ce213' },
  { box: '8e53c72', box2: '93ff6e9', box3: '099c61e', title: 'b51a7f7', box4: '1c4df6d', icon: '5acf608', title2: '1e51d5b', text: 'ec38bfa', box5: '3e93a16', box6: '1e593f6', box7: '205abb8', icon2: 'a7cc0d3', title3: 'c63fcb8', text2: '9b9e970', box8: 'ee5ba45', icon3: 'fb1c58b', title4: 'b272245', text3: '9d0c373', box9: '6090072', box10: '48ee057', icon4: '582ffee', title5: 'dff7cfd', text4: '225f6d4', box11: 'b89cb8f', icon5: 'eb909c4', title6: 'ea4060c', text5: 'b864998' },
] as const;

export default function IncomeProjects({ s, c }: SectionProps<IncomeProjectsData>) {
  return (
    <Box id="9715174" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="59bfad6" c={c}>
        <Text id="c2e2b4c" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="1efaa50" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="24631cc" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="49437cf" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Box id={id.box2} settings='{"background_background":"classic"}' c={c} />
              <Box id={id.box3} c={c}>
                <Heading id={id.title} d={item.title} c={c} />
                <Box id={id.box4} c={c}>
                  <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                  <Heading id={id.title2} d={item.title2} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                </Box>
                <Box id={id.box5} c={c}>
                  <Box id={id.box6} c={c}>
                    <Box id={id.box7} c={c}>
                      <Icon id={id.icon2} cls="elementor-view-default" d={item.icon2} c={c} />
                      <Heading id={id.title3} d={item.title3} c={c} />
                      <Text id={id.text2} d={item.text2} c={c} />
                    </Box>
                    <Box id={id.box8} c={c}>
                      <Icon id={id.icon3} cls="elementor-view-default" d={item.icon3} c={c} />
                      <Heading id={id.title4} d={item.title4} c={c} />
                      <Text id={id.text3} d={item.text3} c={c} />
                    </Box>
                  </Box>
                  <Box id={id.box9} c={c}>
                    <Box id={id.box10} c={c}>
                      <Icon id={id.icon4} cls="elementor-view-default" d={item.icon4} c={c} />
                      <Heading id={id.title5} d={item.title5} c={c} />
                      <Text id={id.text4} d={item.text4} c={c} />
                    </Box>
                    <Box id={id.box11} c={c}>
                      <Icon id={id.icon5} cls="elementor-view-default" d={item.icon5} c={c} />
                      <Heading id={id.title6} d={item.title6} c={c} />
                      <Text id={id.text5} d={item.text5} c={c} />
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
