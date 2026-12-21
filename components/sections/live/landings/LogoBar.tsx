// Elementor section daa1280 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Image } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { LogoBarData } from './types';

export default function LogoBar({ s, c }: SectionProps<LogoBarData>) {
  return (
    <Box id="daa1280" cls="e-con-full she-header-yes e-flex e-con e-parent" settings='{"background_background":"classic","transparent":"yes","scroll_distance_mobile":{"unit":"px","size":60,"sizes":[]},"she_offset_top_mobile":{"unit":"px","size":0,"sizes":[]},"she_padding_mobile":{"unit":"px","top":"8","right":"20","bottom":"8","left":"20","isLinked":false},"transparent_on":["desktop","tablet","mobile"],"scroll_distance":{"unit":"px","size":60,"sizes":[]},"scroll_distance_widescreen":{"unit":"px","size":"","sizes":[]},"scroll_distance_tablet":{"unit":"px","size":"","sizes":[]},"she_offset_top":{"unit":"px","size":0,"sizes":[]},"she_offset_top_widescreen":{"unit":"px","size":"","sizes":[]},"she_offset_top_tablet":{"unit":"px","size":"","sizes":[]},"she_width":{"unit":"%","size":100,"sizes":[]},"she_width_widescreen":{"unit":"px","size":"","sizes":[]},"she_width_tablet":{"unit":"px","size":"","sizes":[]},"she_width_mobile":{"unit":"px","size":"","sizes":[]},"she_padding":{"unit":"px","top":0,"right":"","bottom":0,"left":"","isLinked":true},"she_padding_widescreen":{"unit":"px","top":"","right":"","bottom":"","left":"","isLinked":true},"she_padding_tablet":{"unit":"px","top":"","right":"","bottom":"","left":"","isLinked":true}}' c={c}>
      <Box id="ce8d2e3" cls="e-con-full site-logo e-flex e-con e-child" to={s.link} bare c={c}>
        <Image id="69dc92e" d={s.photo} c={c} />
      </Box>
      <Button id="6daaea6" d={s.button} c={c} />
    </Box>
  );
}
