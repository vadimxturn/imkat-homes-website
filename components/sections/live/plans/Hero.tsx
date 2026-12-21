// Elementor section 1ab8ba5 (pre-approved and pre-planned ADUs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { HeroData } from './types';

const ITEMS_IDS = [
  { box: 'da2390b', box2: '8149d25', box3: '11fd9b3', box4: '0a9e2f1', title: '6489975', button: '12a6369', text: 'e4eaf69', button2: '1ebc139' },
  { box: '65d3de6', box2: '292439f', box3: 'd1d7509', box4: 'd2f1a36', title: '9d61183', button: '9414117', text: '386d8b8', button2: 'beadef4' },
] as const;

export default function Hero({ s, c }: SectionProps<HeroData>) {
  return (
    <Box id="1ab8ba5" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="48fac61" c={c}>
        <Text id="221d2bf" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="2d09e4d" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="be3a82e" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="248652d" cls="e-grid e-con-full e-con e-child" c={c}>
        <Box id="32ebb9e" c={c}>
          <Box id="1bd358a" settings='{"background_background":"classic"}' c={c} />
          <Box id="3e88703" c={c}>
            {s.title2 && <Heading id="db5d6a7" d={s.title2} c={c} />}
            {s.title3 && (
              <Box id="d7d5d21" c={c}>
                <Heading id="db5d6a7-2" d={s.title3} c={c} />
                {s.button && <Button id="84cf414" cls="elementor-align-justify" d={s.button} c={c} />}
              </Box>
            )}
            <Text id="3ac9753" cls="elementor-widget__width-inherit" d={s.text2} c={c} />
          </Box>
          <Button id="62b4029" cls="elementor-align-justify" d={s.button2} c={c} />
        </Box>
        {s.title4 && (
          <Box id="1911dd4" c={c}>
            {c.has('dbd7359') && (
              <Box id="dbd7359" settings='{"background_background":"classic"}' c={c} />
            )}
            <Box id="13d2f8a" c={c}>
              <Heading id="e1f956b" d={s.title4} c={c} />
              {s.text3 !== undefined && <Text id="daac93f" cls="elementor-widget__width-inherit" d={s.text3} c={c} />}
            </Box>
            {s.button3 && <Button id="6723d2d" cls="elementor-align-justify" d={s.button3} c={c} />}
          </Box>
        )}
        {s.items?.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Box id={id.box2} settings='{"background_background":"classic"}' c={c} />
              <Box id={id.box3} c={c}>
                <Box id={id.box4} c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Button id={id.button} cls="elementor-align-justify" d={item.button} c={c} />
                </Box>
                <Text id={id.text} cls="elementor-widget__width-inherit" d={item.text} c={c} />
              </Box>
              <Button id={id.button2} cls="elementor-align-justify" d={item.button2} c={c} />
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
