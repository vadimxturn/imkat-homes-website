// Elementor section b55ecce (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconList, Image, NavMenu, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CompanyFooterData } from './types';

const ITEMS_IDS = [
  { box: '1f63df3', title: '74d0425', menu: 'bb701da' },
  { box: '155881b', title: 'c7f796d', menu: '8f52e8b' },
] as const;

const ITEMS_2_IDS = [
  { box: 'a7da381', title: '25ae628', menu: 'bf0c987' },
  { box: '6d8fb1e', title: 'bee1c0d', menu: '760b8d4' },
  { box: '4b2af30', title: '0035027', menu: '7853f06' },
] as const;

export default function CompanyFooter({ s, c }: SectionProps<CompanyFooterData>) {
  return (
    <Box id="b55ecce" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic","animation_mobile":"none"}' c={c}>
      <Box id="b3b12df" settings='{"background_background":"classic"}' c={c}>
        <Box id="cf8d659" c={c}>
          <Image id="d673bb5" d={s.photo} c={c} />
          <Text id="5ae9ac8" d={s.eyebrow} c={c} />
          <IconList id="6dbcf5c" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list} c={c} />
        </Box>
        <Box id="c4eebbe" c={c}>
          <Box id="44f07fd" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <NavMenu id={id.menu} cls="elementor-nav-menu__align-start elementor-nav-menu--dropdown-none" settings='{"layout":"vertical","submenu_icon":{"value":"<i class=\"fas fa-caret-down\" aria-hidden=\"true\"><\/i>","library":"fa-solid"}}' d={item.menu} c={c} />
                </Box>
              );
            })}
            <Box id="5e864a2" c={c}>
              <Heading id="4e5f1f3" d={s.title} c={c} />
              <IconList id="680920f" cls="elementor-align-start elementor-icon-list--layout-traditional elementor-list-item-link-full_width" d={s.list2} c={c} />
            </Box>
          </Box>
          <Box id="c6a25fc" c={c}>
            {s.items2.map((item, i) => {
              const id = ITEMS_2_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <NavMenu id={id.menu} cls="elementor-nav-menu__align-start elementor-nav-menu--dropdown-none" settings='{"layout":"vertical","submenu_icon":{"value":"<i class=\"fas fa-caret-down\" aria-hidden=\"true\"><\/i>","library":"fa-solid"}}' d={item.menu} c={c} />
                </Box>
              );
            })}
          </Box>
        </Box>
      </Box>
      <Image id="97dfb15" d={s.photo2} c={c} />
      <Box id="ae3273d" c={c}>
        <Text id="33bbde1" d={s.text} c={c} />
        {s.text2 !== undefined && <Text id="5793cf9" d={s.text2} c={c} />}
      </Box>
    </Box>
  );
}
