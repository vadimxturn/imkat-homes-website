// Elementor section 73af7f7 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { DesignOnlineData } from './types';

const ITEMS_IDS = [
  { box: 'e4fb521', title: '11a80ff', text: 'c6cc021', button: '59d6e22', photo: '4625bee' },
  { box: 'b7cee79', title: 'c394921', text: '1dbf7fd', button: 'fd58d42', photo: '2fd1fd6' },
] as const;

export default function DesignOnline({ s, c }: SectionProps<DesignOnlineData>) {
  return (
    <Box id="73af7f7" cls="e-flex e-con-boxed e-con e-parent" c={c}>
      {s.items.map((item, i) => {
        const id = ITEMS_IDS[i]!;
        return (
          <Box key={id.box} id={id.box} settings='{"background_background":"classic","animation":"slideInUp"}' c={c}>
            <Heading id={id.title} d={item.title} c={c} />
            <Text id={id.text} cls="elementor-widget__width-initial" d={item.text} c={c} />
            <Button id={id.button} cls="elementor-align-center" d={item.button} c={c} />
            <Image id={id.photo} d={item.photo} c={c} />
          </Box>
        );
      })}
    </Box>
  );
}
