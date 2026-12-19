// Elementor section 6a94445 (attached, detached and pool house ADUs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Carousel, Heading, Icon, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { FeaturesData } from './types';

const ITEMS_IDS = [
  { box: '97b9e7c', box2: '5349299', box3: '7b57fa9', title: '746a54b', text: '407c049', box4: '833c7b6', icon: '7a0bd17' },
  { box: 'c271d99', box2: 'd809002', box3: '7f7d278', title: 'bf05483', text: '857c1a8', box4: '2e0b4c2', icon: 'ecaf388' },
] as const;

const ITEMS_2_IDS = [
  { box: '3578e89', box2: '435dfce', box3: '0971f0f', title: '2a4fbec', text: 'b7da4b2', box4: 'cada32a', icon: 'e5ad913' },
  { box: '9d7d901', box2: 'dd1e32f', box3: 'addffd6', title: '745b760', text: 'f14a145', box4: '2527ab4', icon: '1d8a139' },
] as const;

const ITEMS_3_IDS = [
  { box: '4c64a41', box2: '74874f9', title: 'd20faaf', text: '0470d19', box3: '7c3282f', icon: 'c2b4ec5' },
  { box: 'ba59e72', box2: 'b4f88a0', title: '4b8b508', text: '8794bcf', box3: '1be66ba', icon: 'b032f45' },
  { box: 'f3a15be', box2: 'c84cab1', title: 'dca98bc', text: '933b9f0', box3: '0584d89', icon: 'c252f8a' },
] as const;

export default function Features({ s, c }: SectionProps<FeaturesData>) {
  return (
    <Box id="6a94445" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="3f12d5f" c={c}>
        <Text id="978c23b" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="e15cdcb" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="8e9137b" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      {s.items && (
        <Carousel id="a64a16e" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-widget elementor-widget-n-carousel" settings='{"carousel_items":[{"slide_title":"Slide #1","_id":"b05259c"},{"slide_title":"Slide #1","_id":"463a203"},{"slide_title":"Slide #1","_id":"6a9a795"},{"slide_title":"Slide #1","_id":"29d001f"},{"slide_title":"Slide #1","_id":"4e731ec"}],"slides_to_show_tablet":"1","slides_to_scroll_tablet":"1","slides_to_show_mobile":"1","autoplay":"yes","autoplay_speed":5000,"pause_on_hover":"yes","pause_on_interaction":"yes","infinite":"yes","speed":500,"offset_sides":"none","image_spacing_custom":{"unit":"px","size":10,"sizes":[]},"image_spacing_custom_widescreen":{"unit":"px","size":"","sizes":[]},"image_spacing_custom_tablet":{"unit":"px","size":"","sizes":[]},"image_spacing_custom_mobile":{"unit":"px","size":"","sizes":[]}}' c={c}>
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
          {c.has('ccf2db4') && (
            <Box id="ccf2db4" c={c}>
              {c.has('99e7127') && (
                <Box id="99e7127" settings='{"background_background":"classic"}' c={c} />
              )}
            </Box>
          )}
          {s.items2?.map((item, i) => {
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
      )}
      {s.items3 && (
        <Box id="b725003" c={c}>
          {s.items3.map((item, i) => {
            const id = ITEMS_3_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                  <Box id={id.box3} settings='{"background_background":"classic","position":"absolute"}' c={c}>
                    <Icon id={id.icon} cls="elementor-view-default" d={item.icon} c={c} />
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Box>
      )}
    </Box>
  );
}
