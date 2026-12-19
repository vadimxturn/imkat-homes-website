// Elementor section 73e2f09 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, HtmlBlock, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ProcessScrollData } from './types';

const ITEMS_IDS = [
  { box: '012d3ce', box2: 'a9af43f', box3: '04bf595', box4: 'b32edf8', title: '3eafd09', text: 'd45208b', box5: '2d721d8', text2: 'cbf0326' },
  { box: '58f7878', box2: 'fc731ac', box3: '7062cda', box4: '84f8781', title: 'eec2de3', text: '3d2b30a', box5: '6c624b7', text2: '589fae1' },
  { box: 'ad3a9da', box2: '2bfdb84', box3: 'e13db4c', box4: '4e7684b', title: '7878f08', text: '0deabc7', box5: '3764328', text2: '2a392c2' },
  { box: 'd294343', box2: 'cdf257f', box3: '4f1be6a', box4: '8806927', title: '1588980', text: '85b1bc3', box5: '54725b8', text2: 'a6950d9' },
  { box: 'c49ac17', box2: 'ef24cbc', box3: '8576735', box4: 'be07b7a', title: 'a21d213', text: '95fe511', box5: '990ced5', text2: '7284acf' },
  { box: '0a84780', box2: 'c96765d', box3: 'ee29245', box4: 'c20503c', title: 'f627f5b', text: 'e78653a', box5: '08e2cd2', text2: 'eec56e4' },
] as const;

export default function ProcessScroll({ s, c }: SectionProps<ProcessScrollData>) {
  return (
    <Box id="73e2f09" cls="e-con-full mdw-horizontal-scroll elementor-hidden-mobile elementor-hidden-tablet e-flex e-con e-parent" c={c}>
      <Box id="c7c5712" c={c}>
        <HtmlBlock id="3896711" d={s.html} c={c} />
        <Box id="10f893d" c={c}>
          <Box id="a43adf1" c={c}>
            <Box id="2a09eb3" settings='{"background_background":"classic"}' c={c}>
              <Box id="49bb178" settings='{"background_background":"classic"}' c={c}>
                <Heading id="13d1a8e" d={s.title} c={c} />
                <Text id="a61531f" d={s.text} c={c} />
                <Box id="27ee572" settings='{"background_background":"classic","position":"absolute"}' c={c}>
                  <Text id="33cf49c" d={s.text2} c={c} />
                </Box>
              </Box>
            </Box>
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
                      <Text id={id.text2} d={item.text2} c={c} />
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
