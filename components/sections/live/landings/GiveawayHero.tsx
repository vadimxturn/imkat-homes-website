// Elementor section 56a0a67d (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, IconBox, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { GiveawayHeroData } from './types';

export default function GiveawayHero({ s, c }: SectionProps<GiveawayHeroData>) {
  return (
    <Box id="56a0a67d" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="65389bcd" settings='{"background_background":"video","background_video_link":"https:\/\/imkatconstruction.com\/wp-content\/uploads\/2026\/03\/750-SQFT-ADU-Tour-in-Davis-California-Imkat-Homes-1080p-h264-2.mp4","background_play_on_mobile":"yes"}' video="hosted" c={c}>
        <Box id="27969990" c={c}>
          <Image id="600f8f7e" eager={1} d={s.photo} c={c} />
        </Box>
        <Box id="6ff11655" c={c}>
          <Text id="38247b3" d={s.eyebrow} c={c} />
          <Heading id="4d195c4c" d={s.title} c={c} />
          <Box id="679a6a48" c={c}>
            <Text id="3280c7d9" d={s.text} c={c} />
          </Box>
          <Text id="b272850" cls="elementor-widget__width-initial" d={s.text2} c={c} />
          <IconBox id="787c861d" cls="elementor-position-inline-end elementor-mobile-position-inline-end elementor-view-default" d={s.card} c={c} />
          <Heading id="22b414a1" d={s.title2} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
