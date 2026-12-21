// Elementor section 1c38721 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Image } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { LogoBar3Data } from './types';

export default function LogoBar3({ s, c }: SectionProps<LogoBar3Data>) {
  return (
    <Box id="1c38721" cls="e-con-full she-header-yes e-flex e-con e-parent" settings='{"background_background":"classic","transparent":"yes","transparent_on":["desktop","tablet","mobile"],"scroll_distance":{"unit":"px","size":60,"sizes":[]},"scroll_distance_widescreen":{"unit":"px","size":"","sizes":[]},"scroll_distance_tablet":{"unit":"px","size":"","sizes":[]},"scroll_distance_mobile":{"unit":"px","size":"","sizes":[]},"she_offset_top":{"unit":"px","size":0,"sizes":[]},"she_offset_top_widescreen":{"unit":"px","size":"","sizes":[]},"she_offset_top_tablet":{"unit":"px","size":"","sizes":[]},"she_offset_top_mobile":{"unit":"px","size":"","sizes":[]},"she_width":{"unit":"%","size":100,"sizes":[]},"she_width_widescreen":{"unit":"px","size":"","sizes":[]},"she_width_tablet":{"unit":"px","size":"","sizes":[]},"she_width_mobile":{"unit":"px","size":"","sizes":[]},"she_padding":{"unit":"px","top":0,"right":"","bottom":0,"left":"","isLinked":true},"she_padding_widescreen":{"unit":"px","top":"","right":"","bottom":"","left":"","isLinked":true},"she_padding_tablet":{"unit":"px","top":"","right":"","bottom":"","left":"","isLinked":true},"she_padding_mobile":{"unit":"px","top":"","right":"","bottom":"","left":"","isLinked":true}}' c={c}>
      <Box id="88be96f" cls="e-con-full site-logo e-flex e-con e-child" to={s.link} bare c={c}>
        <Image id="3b6e8ba" d={s.photo} c={c} />
      </Box>
      <Button id="23a0263" d={s.button} c={c} />
    </Box>
  );
}
