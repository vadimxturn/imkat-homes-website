// Elementor section 0fef2b0 (ADUs for investors). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Carousel, Heading, Icon, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { WhoInvestsData } from './types';

const ITEMS_IDS = [
  { box: 'bd4aead', box2: 'de475fb', box3: '78a3463', title: '712e41a', text: '2106525', box4: 'f573134', icon: '3e6377d' },
  { box: '2a925dc', box2: '50fa328', box3: '1c4940c', title: '35ac3af', text: 'f5cee5b', box4: '38ed97f', icon: 'e111f05' },
] as const;

const ITEMS_2_IDS = [
  { box: '0b7bf48', box2: '2f19a1f', box3: '77c5eca', title: 'b5d7b3d', text: '7a5da77', box4: 'cebdd00', icon: '2823213' },
  { box: 'a380d68', box2: 'e81c62c', box3: 'a644b7d', title: '6c29d44', text: '939790b', box4: 'c1637a7', icon: '01ff9aa' },
] as const;

export default function WhoInvests({ s, c }: SectionProps<WhoInvestsData>) {
  return (
    <Box id="0fef2b0" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="a6f0cc5" c={c}>
        <Text id="eed02a8" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="3855cee" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="6d322b7" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Carousel id="ba1a2dd" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-widget elementor-widget-n-carousel" settings='{"carousel_items":[{"slide_title":"Slide #1","_id":"b05259c"},{"slide_title":"Slide #1","_id":"463a203"},{"slide_title":"Slide #1","_id":"6a9a795"},{"slide_title":"Slide #1","_id":"29d001f"},{"slide_title":"Slide #1","_id":"4e731ec"}],"slides_to_show_tablet":"1","slides_to_scroll_tablet":"1","slides_to_show_mobile":"1","autoplay":"yes","autoplay_speed":5000,"pause_on_hover":"yes","pause_on_interaction":"yes","infinite":"yes","speed":500,"offset_sides":"none","image_spacing_custom":{"unit":"px","size":10,"sizes":[]},"image_spacing_custom_widescreen":{"unit":"px","size":"","sizes":[]},"image_spacing_custom_tablet":{"unit":"px","size":"","sizes":[]},"image_spacing_custom_mobile":{"unit":"px","size":"","sizes":[]}}' c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box3} settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                  <Box id={id.box4} settings='{"background_background":"classic","position":"absolute"}' c={c}>
                    <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                  </Box>
                </Box>
              </Box>
            </Box>
          );
        })}
        <Box id="904e229" c={c}>
          <Box id="dd9db35" settings='{"background_background":"classic"}' c={c} />
        </Box>
        {s.items2.map((item, i) => {
          const id = ITEMS_2_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box3} settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                  <Box id={id.box4} settings='{"background_background":"classic","position":"absolute"}' c={c}>
                    <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                  </Box>
                </Box>
              </Box>
            </Box>
          );
        })}
      </Carousel>
    </Box>
  );
}
