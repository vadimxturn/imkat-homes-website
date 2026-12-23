// What IMKAT does itself, step by step (Elementor section of the city ad landing pages)
import { Box, Button, Heading, Image, Spacer, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { WhyImkatData } from '@/types/landingBlocks';

const ITEMS_IDS = [
  { box: '62a59607', box2: '27a8817d', spacer: 'b49a09a', box3: 'b8bc090', title: '732e30e5', text: '33dc9bbf', text2: '562e00ec', title2: '1ca4cf42' },
  { box: '37a5a98c', box2: '253d5fce', spacer: 'ecf9856', box3: '3ad527d6', title: '55d59f75', text: '24575679', text2: '2b8ef441', title2: '7632fba4' },
  { box: '7b8fa660', box2: '63690f48', spacer: '58c2774f', box3: '60415b57', title: '6a4cc57b', text: '2ecac2c3', text2: '780a5c18', title2: 'da50df4' },
  { box: '5b921016', box2: '3917dca6', spacer: '723076ae', box3: '2e333397', title: '70efca14', text: '509ea213', text2: '30f86a1b', title2: '151e4fce' },
] as const;

export default function LandingWhyImkat({ s, c }: SectionProps<WhyImkatData>) {
  return (
    <Box id="5a185534" as="section" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="b665713" c={c}>
        <Box id="62685096" cls="e-con-full ikl-grow ikl-whyimkat-copy e-flex e-con e-child" c={c}>
          <Heading id="44ab8740" cls="elementor-widget__width-auto ikl-eyebrow ikl-eyebrow--dark" d={s.title} c={c} />
          <Heading id="77690da9" d={s.title2} c={c} />
          <Text id="2d7eec0e" cls="ikl-text elementor-hidden-mobile" d={s.text} c={c} />
          <Box id="78122ca" c={c}>
            {s.items.map((item, i) => {
              const id = ITEMS_IDS[i]!;
              return (
                <Box key={id.box} id={id.box} c={c}>
                  <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                    <Spacer id={id.spacer} cls="elementor-widget__width-initial ikl-svg" d={item.spacer} c={c} />
                  </Box>
                  <Box id={id.box3} cls="e-con-full ikl-grow e-flex e-con e-child" c={c}>
                    <Heading id={id.title} d={item.title} c={c} />
                    <Text id={id.text} cls="ikl-text elementor-hidden-mobile" d={item.text} c={c} />
                    <Text id={id.text2} cls="ikl-text elementor-hidden-desktop elementor-hidden-tablet" d={item.text2} c={c} />
                  </Box>
                  <Heading id={id.title2} cls="elementor-widget__width-auto elementor-hidden-mobile" d={item.title2} c={c} />
                </Box>
              );
            })}
          </Box>
          <Button id="5c7d8783" cls="ikl-btn elementor-mobile-align-justify elementor-widget-mobile__width-initial" d={s.button} c={c} />
        </Box>
        <Box id="35c0cb38" cls="e-con-full ikl-whyimkat-photos e-flex e-con e-child" settings='{"position":"relative"}' c={c}>
          <Box id="52a6ee9d" c={c}>
            <Image id="6f26419" d={s.photo} c={c} />
          </Box>
          <Image id="5ae9ee7a" cls="elementor-absolute elementor-widget__width-auto elementor-hidden-tablet elementor-hidden-mobile" settings='{"_position":"absolute"}' d={s.photo2} c={c} />
          <Box id="5461964f" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" settings='{"position":"absolute","background_background":"classic"}' c={c}>
            <Box id="6176b868" settings='{"background_background":"classic"}' c={c}>
              <Spacer id="515ff5e5" cls="elementor-widget__width-initial ikl-svg" d={s.spacer} c={c} />
            </Box>
            <Box id="394864fa" cls="e-con-full ikl-hug e-flex e-con e-child" c={c}>
              <Heading id="19cefdcf" d={s.title3} c={c} />
              <Text id="145a1c9b" cls="ikl-text" d={s.text2} c={c} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
