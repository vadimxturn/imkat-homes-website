// Elementor section 344fcc0 (ADU design, engineering, permits and pre-construction). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Carousel, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ProcessSliderData } from './types';

const ITEMS_IDS = [
  { box: '5abda52', box2: '831229f', box3: '8cee340', title: '9737c33', text: 'ab0d5f6', box4: '4a4c0ce', text2: 'd3e9c66' },
  { box: 'cb07645', box2: '54c1a48', box3: '3f0a3a9', title: 'f0981f3', text: 'df9c242', box4: '090e124', text2: 'c38b8e2' },
  { box: 'da9c7a8', box2: 'bbd55aa', box3: 'cc72471', title: 'c1e0296', text: '7db21ae', box4: '3722fd1', text2: 'c55c531' },
  { box: '90507b2', box2: '1f169f8', box3: '2b604fd', title: '88978f7', text: '33112f2', box4: 'd5fb86d', text2: 'e7dc10f' },
  { box: '27c4fa1', box2: '41fa671', box3: 'b6e52c3', title: 'd7b2924', text: 'c912235', box4: 'd3ff699', text2: '6169f2f' },
  { box: '8e55a1e', box2: '75c2db4', box3: 'e70faeb', title: '25dbb56', text: 'e9998e5', box4: '5142d93', text2: '74a9a59' },
  { box: '8b5dc70', box2: '074a595', box3: '29abca1', title: 'e81f298', text: '73a4316', box4: 'd8edc68', text2: '2f59a70' },
] as const;

export default function ProcessSlider({ s, c }: SectionProps<ProcessSliderData>) {
  return (
    <Box id="344fcc0" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="dd2a592" c={c}>
        <Text id="b842e2a" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="a301398" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title} c={c} />
        <Heading id="450c6d8" cls="elementor-widget__width-inherit elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet" d={s.title2} c={c} />
        <Text id="eb3d6be" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Carousel id="240844d" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-widget elementor-widget-n-carousel" settings='{"carousel_items":[{"slide_title":"Slide #1","_id":"b05259c"},{"slide_title":"Slide #1","_id":"463a203"},{"slide_title":"Slide #1","_id":"6a9a795"},{"slide_title":"Slide #1","_id":"29d001f"},{"slide_title":"Slide #1","_id":"4e731ec"},{"slide_title":"Slide #1","_id":"d08967e"},{"slide_title":"Slide #1","_id":"89b7642"}],"slides_to_show_tablet":"1","slides_to_scroll_tablet":"1","slides_to_show_mobile":"1","autoplay":"yes","autoplay_speed":5000,"pause_on_hover":"yes","pause_on_interaction":"yes","infinite":"yes","speed":500,"offset_sides":"none","image_spacing_custom":{"unit":"px","size":10,"sizes":[]},"image_spacing_custom_widescreen":{"unit":"px","size":"","sizes":[]},"image_spacing_custom_tablet":{"unit":"px","size":"","sizes":[]},"image_spacing_custom_mobile":{"unit":"px","size":"","sizes":[]}}' c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} c={c}>
              <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box3} settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                  <Box id={id.box4} settings='{"background_background":"classic","position":"absolute"}' c={c}>
                    <Text id={id.text2} d={item.text2} c={c} />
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
