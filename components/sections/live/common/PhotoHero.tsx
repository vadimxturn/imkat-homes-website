// Elementor section e7c42d4 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, IconList, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { PhotoHeroData } from './types';

export default function PhotoHero({ s, c }: SectionProps<PhotoHeroData>) {
  return (
    <Box id="e7c42d4" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="15fb542" settings='{"background_background":"classic"}' c={c}>
        {s.eyebrow && (
          <Box id="a5f2717" cls="e-con-full elementor-hidden-mobile e-flex e-con e-child" settings='{"position":"absolute"}' c={c}>
            <Text id="24c678c" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
            {s.title && <Heading id="088a391" cls="elementor-hidden-mobile" d={s.title} c={c} />}
            {s.text !== undefined && <Text id="e3ba8ba" d={s.text} c={c} />}
            {s.button && (
              <Box id="ff68624" c={c}>
                <Button id="b7836b5" cls="elementor-align-left elementor-mobile-align-justify" d={s.button} c={c} />
              </Box>
            )}
            {s.photo && (
              <Box id="ac5d834" c={c}>
                <Image id="a66ff9a" eager={1} d={s.photo} c={c} />
                {s.list && <IconList id="b34c149" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list} c={c} />}
              </Box>
            )}
          </Box>
        )}
        {s.text2 && (
          <Box id="60bab91" c={c}>
            <Text id="3b2e8f9" cls="elementor-widget__width-auto" d={s.text2} c={c} />
            {s.title2 && <Heading id="7992b84" d={s.title2} c={c} />}
            {s.text3 !== undefined && <Text id="0839269" d={s.text3} c={c} />}
          </Box>
        )}
        {s.button2 && (
          <Box id="4cc5ea5" c={c}>
            <Button id="2873c50" cls="elementor-align-left elementor-mobile-align-justify" d={s.button2} c={c} />
            {s.button3 && <Button id="e4b4c10" cls="elementor-align-left elementor-mobile-align-justify" d={s.button3} c={c} />}
          </Box>
        )}
      </Box>
      {s.eyebrow && (
        <Box id="456eae9" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
          <Box id="8a1fee5" c={c}>
            <Text id="af7bec0" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
            {s.title3 && <Heading id="b9d47c8" cls="elementor-hidden-widescreen elementor-hidden-desktop" d={s.title3} c={c} />}
            {s.text !== undefined && <Text id="cb3d264" d={s.text} c={c} />}
          </Box>
          {s.button4 && (
            <Box id="4ecc23b" c={c}>
              <Button id="9d465cd" cls="elementor-align-left elementor-mobile-align-justify elementor-widget__width-inherit" d={s.button4} c={c} />
            </Box>
          )}
          {s.photo && (
            <Box id="4ca6fd4" c={c}>
              <Image id="8541559" eager={1} d={s.photo} c={c} />
              {s.list && <IconList id="a9315d2" cls="elementor-icon-list--layout-inline elementor-align-center elementor-list-item-link-full_width" d={s.list} c={c} />}
            </Box>
          )}
        </Box>
      )}
    </Box>
  );
}
