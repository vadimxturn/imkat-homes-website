// Elementor section 010c855 (about us). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Carousel, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PeopleData } from './types';

const ITEMS_IDS = [
  { box: 'ee27bfe', photo: '902d6a9', box2: 'dd9c32a', eyebrow: '77619a9', text: '9afde1a' },
  { box: 'c815f2b', photo: 'bdee69b', box2: 'ceb61d7', eyebrow: 'cf11277', text: '8f78731' },
] as const;

const ITEMS_2_IDS = [
  { box: 'f900cb1', photo: '39eb432', box2: '2005258', eyebrow: '1638591', text: 'de2c9bd' },
  { box: '71494c2', photo: '5fbaea3', box2: '7ce114a', eyebrow: '79c3beb', text: '40bb4c8' },
  { box: 'e6b06e3', photo: '2d6b94c', box2: '08c52d8', eyebrow: 'd624a3e', text: '883fc6a' },
] as const;

const ITEMS_3_IDS = [
  { box: '160589f', box2: '9d4ba0c', photo: '1a894c2', box3: 'b3a22e6', eyebrow: '7e1289a', text: 'e2b7ae5' },
  { box: '3e8d9f3', box2: '5e71ae9', photo: '1972a48', box3: '3dac54f', eyebrow: 'ab0e711', text: 'db596a9' },
  { box: '833cd29', box2: 'bbdd3dc', photo: '083c082', box3: 'e15350a', eyebrow: '857e0ed', text: '8af2438' },
] as const;

export default function People({ s, c }: SectionProps<PeopleData>) {
  return (
    <Box id="010c855" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="19653bd" cls="e-flex e-con-boxed e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Box id="a33ed27" c={c}>
          <Text id="8469163" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="df6429f" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="b3d015d" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
        <Box id="e3577d8" cls="e-grid e-con-full e-con e-child" c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Image id={id.photo} eager={1} d={item.photo} c={c} />
                <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                  <Text id={id.eyebrow} d={item.eyebrow} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                </Box>
              </Box>
            );
          })}
        </Box>
        <Box id="54b611c" cls="e-grid e-con-full elementor-hidden-mobile e-con e-child" c={c}>
          {s.items2.map((item, i) => {
            const id = ITEMS_2_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Image id={id.photo} eager={i < 1 ? 1 : 0} d={item.photo} c={c} />
                <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                  <Text id={id.eyebrow} d={item.eyebrow} c={c} />
                  <Text id={id.text} d={item.text} c={c} />
                </Box>
              </Box>
            );
          })}
        </Box>
        <Carousel id="373deae" cls="elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-widget elementor-widget-n-carousel" settings='{"carousel_items":[{"slide_title":"Slide #1","_id":"3a708c1"},{"slide_title":"Slide #1","_id":"f038a2f"},{"slide_title":"Slide #1","_id":"1d16812"}],"slides_to_scroll_mobile":"1","image_spacing_custom_mobile":{"unit":"px","size":16,"sizes":[]},"slides_to_show_tablet":"2","slides_to_show_mobile":"1","autoplay":"yes","autoplay_speed":5000,"pause_on_hover":"yes","pause_on_interaction":"yes","infinite":"yes","speed":500,"offset_sides":"none","image_spacing_custom":{"unit":"px","size":10,"sizes":[]},"image_spacing_custom_widescreen":{"unit":"px","size":"","sizes":[]},"image_spacing_custom_tablet":{"unit":"px","size":"","sizes":[]}}' c={c}>
          {s.items3.map((item, i) => {
            const id = ITEMS_3_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} c={c}>
                <Box id={id.box2} c={c}>
                  <Image id={id.photo} d={item.photo} c={c} />
                  <Box id={id.box3} settings='{"background_background":"classic"}' c={c}>
                    <Text id={id.eyebrow} d={item.eyebrow} c={c} />
                    <Text id={id.text} d={item.text} c={c} />
                  </Box>
                </Box>
              </Box>
            );
          })}
        </Carousel>
      </Box>
    </Box>
  );
}
