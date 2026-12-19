// Elementor section 781fb87 (pre-approved and pre-planned ADUs). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { BeforeYouBuildData } from './types';

const ITEMS_IDS = [
  { box: '146aa3f', box2: '44308a8', title: '0fc567c', text: '12a3f34' },
  { box: 'eb33eb8', box2: '8785eb0', title: '02a3c53', text: 'bc60937' },
  { box: '04ef405', box2: '8462b45', title: '90b0742', text: '457af17' },
  { box: 'fb68731', box2: 'e5cf9ee', title: '626054e', text: '5125414' },
  { box: 'c98e517', box2: '0ee9443', title: 'cf7f8b1', text: '7269e3a' },
  { box: 'ba64803', box2: '6ae33e7', title: 'e2a5e7e', text: 'bef74be' },
] as const;

export default function BeforeYouBuild({ s, c }: SectionProps<BeforeYouBuildData>) {
  return (
    <Box id="781fb87" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="08a61eb" c={c}>
        <Box id="dd798b0" settings='{"sticky":"top","sticky_on":["widescreen","desktop"],"sticky_offset":88,"sticky_parent":"yes","sticky_effects_offset":0,"sticky_anchor_link_offset":0}' c={c}>
          <Text id="a458eec" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
          <Heading id="fd16309" cls="elementor-widget__width-inherit" d={s.title} c={c} />
          <Text id="600c63a" cls="elementor-widget__width-inherit" d={s.text} c={c} />
        </Box>
      </Box>
      <Box id="9a8d551" cls="e-grid e-con-full e-con e-child" c={c}>
        {s.items.map((item, i) => {
          const id = ITEMS_IDS[i]!;
          return (
            <Box key={id.box} id={id.box} settings='{"background_background":"classic"}' c={c}>
              <Box id={id.box2} settings='{"background_background":"classic"}' c={c}>
                <Heading id={id.title} d={item.title} c={c} />
                <Text id={id.text} cls="elementor-widget__width-inherit" d={item.text} c={c} />
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
}
