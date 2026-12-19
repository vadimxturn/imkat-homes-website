// Elementor section e8e50a0 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconBox, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { StatsHeroData } from './types';

const CARDS_IDS = [
  { card: '58994d5' },
  { card: 'bdade32' },
  { card: '6c3bb47' },
  { card: '3b7244c' },
] as const;

export default function StatsHero({ s, c }: SectionProps<StatsHeroData>) {
  return (
    <Box id="e8e50a0" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="cf592c4" settings='{"background_background":"classic"}' c={c}>
        {s.title && (
          <Box id="a557ad7" c={c}>
            {s.eyebrow && <Text id="813d3b4" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />}
            {s.text && <Text id="62c0cde" cls="elementor-widget__width-auto" d={s.text} c={c} />}
            <Heading id="418bc52" cls="elementor-hidden-tablet elementor-hidden-mobile" d={s.title} c={c} />
            {s.title2 && <Heading id="c0bb6e7" d={s.title2} c={c} />}
            {s.title3 && <Heading id="be49953" cls="elementor-hidden-widescreen elementor-hidden-desktop" d={s.title3} c={c} />}
            {s.text2 && <Text id="096e486" d={s.text2} c={c} />}
          </Box>
        )}
        {s.button && <Button id="82ad2c5" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />}
        {s.button2 && (
          <Box id="2a4858f" c={c}>
            <Button id="234ef5a" cls="elementor-align-left elementor-mobile-align-justify" d={s.button2} c={c} />
            {s.button3 && <Button id="82ad2c5-2" cls="elementor-align-left elementor-mobile-align-justify" d={s.button3} c={c} />}
          </Box>
        )}
      </Box>
      {s.cards && (
        <Box id="147eab7" settings='{"background_background":"classic"}' c={c}>
          <Box id="ca0ff8b" cls="e-grid e-con-full e-con e-child" c={c}>
            {s.cards.map((item, i) => {
              const id = CARDS_IDS[i]!;
              return (
                <IconBox key={id.card} id={id.card} cls="elementor-view-default elementor-position-block-start elementor-mobile-position-block-start" d={item.card} c={c} />
              );
            })}
          </Box>
        </Box>
      )}
    </Box>
  );
}
