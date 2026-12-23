// The four steps from first call to keys (Elementor section of the city ad landing pages)
import { Box, Button, Heading, HtmlBlock, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ProcessData } from '@/types/landingBlocks';

const ITEMS_IDS = [
  { box: '315371f4', box2: '5f632579', title: '4d5ea667', box3: '5de740a8', title2: '21b5f779', title3: '2f4493e3', text: '41544169', text2: 'd8269e4' },
  { box: '6470ef06', box2: '1503977c', title: '4cb6ef21', box3: '149229bd', title2: '170a008c', title3: '7a40739', text: '443a9f63', text2: '629b46ac' },
  { box: '162f826c', box2: '7ae25854', title: '6e755f30', box3: '437f6aad', title2: '76a6ba5d', title3: '2608946d', text: '1dba1165', text2: '2dc18543' },
  { box: '4b5e80d1', box2: '5b53ddc9', title: '6c80158a', box3: '65c2a62e', title2: '49d5fed3', title3: '49f2f6f3', text: '19b143fd', text2: '1bc96b5a' },
] as const;

export default function LandingProcess({ s, c }: SectionProps<ProcessData>) {
  return (
    <Box id="1a532647" as="section" cls="e-con-full e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="6f39be65" c={c}>
        <Box id="72421800" c={c}>
          <Heading id="57a96eec" cls="elementor-widget__width-auto ikl-eyebrow" d={s.title} c={c} />
          <Heading id="a211f9f" d={s.title2} c={c} />
          <Text id="49cd1053" cls="ikl-text elementor-hidden-mobile" d={s.text} c={c} />
          <Image id="4de99d2e" cls="elementor-hidden-mobile" d={s.photo} c={c} />
          <Button id="5f6b04e3" cls="ikl-btn elementor-hidden-mobile" d={s.button} c={c} />
        </Box>
        <Box id="1f03eff7" cls="e-con-full ikl-timeline ikl-grow imk-tl e-flex e-con e-child" settings='{"position":"relative"}' c={c}>
          {s.items.map((item, i) => {
            const id = ITEMS_IDS[i]!;
            return (
              <Box key={id.box} id={id.box} cls="e-con-full imk-tl-step e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
                <Box id={id.box2} cls="e-con-full imk-tl-num e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
                  <Heading id={id.title} d={item.title} c={c} />
                </Box>
                <Box id={id.box3} cls="e-con-full ikl-grow e-flex e-con e-child" c={c}>
                  <Heading id={id.title2} cls="elementor-hidden-mobile" d={item.title2} c={c} />
                  <Heading id={id.title3} d={item.title3} c={c} />
                  <Text id={id.text} cls="ikl-text elementor-hidden-mobile" d={item.text} c={c} />
                  <Text id={id.text2} cls="ikl-text elementor-hidden-desktop elementor-hidden-tablet" d={item.text2} c={c} />
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
      <HtmlBlock id="cc7a2e5" d={s.html} c={c} />
    </Box>
  );
}
