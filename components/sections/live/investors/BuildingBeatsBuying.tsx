// Elementor section 5611bdc (ADUs for investors). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BuildingBeatsBuyingData } from './types';

const ITEMS_IDS = [
  { box: 'fa9eb55', title: '7e9530d' },
  { box: 'd0e6fca', title: 'afb8b20' },
  { box: '3938be8', title: 'd418068' },
  { box: '339c6bb', title: 'd9c78a7' },
  { box: 'a5ed629', title: 'a2f86fb' },
  { box: '3134ec6', title: 'f64b42c' },
  { box: 'd078462', title: '4fdc6ed' },
  { box: '04df7e9', title: '0f5a754' },
  { box: '06bc1d5', title: 'c550d6c' },
] as const;

const ITEMS_2_IDS = [
  { box: '6424b22', list: '3275970' },
  { box: '2ccc32f', list: '5546d49' },
  { box: '53e4ee5', list: '9391cf2' },
  { box: 'b80622f', list: '6aece68' },
  { box: '1d5b4b9', list: '9047f7c' },
  { box: 'ea3e9a8', list: '95d2970' },
  { box: 'f1ac58f', list: '927f42f' },
  { box: '9f143a2', list: 'f0303ae' },
] as const;

const ITEMS_3_IDS = [
  { box: 'dffada1', list: '42c4957' },
  { box: '1a2a9aa', list: '7be0ec6' },
  { box: 'c667e6a', list: '86af815' },
  { box: 'd4fe958', list: 'eb84e55' },
  { box: '1073fd6', list: '20a9ee5' },
  { box: 'fc3f484', list: 'a919a15' },
  { box: '6148ad6', list: '32e9a05' },
  { box: '0a2e8de', list: '43e0d70' },
] as const;

export default function BuildingBeatsBuying({ s, c }: SectionProps<BuildingBeatsBuyingData>) {
  return (
    <Box id="5611bdc" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="7757377" c={c}>
        <Text id="064cce4" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="08ad7af" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title} c={c} />
        <Heading id="31de807" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title2} c={c} />
        <Text id="4f2b70e" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="436b7a7" cls="e-con-full table-scroll-wrap e-flex e-con e-child" c={c}>
        <Box id="b83e296" cls="e-con-full table-scroll-inner e-flex e-con e-child" c={c}>
          <Box id="eaf3de2" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                </Box>
              );
            })}
          </Box>
          <Box id="660157f" settings='{"background_background":"classic"}' c={c}>
            <Box id="a7673b1" c={c}>
              <Image id="d422102" d={s.photo} c={c} />
            </Box>
            {s.items2.map((item, i) => {
              const id = ITEMS_2_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <IconList id={id.list} cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                </Box>
              );
            })}
          </Box>
          <Box id="0b27051" c={c}>
            <Box id="f425077" settings='{"background_background":"classic"}' c={c}>
              <Heading id="2441b1b" d={s.title3} c={c} />
            </Box>
            {s.items3.map((item, i) => {
              const id = ITEMS_3_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                  <IconList id={id.list} cls="elementor-align-center elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={item.list} c={c} />
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
