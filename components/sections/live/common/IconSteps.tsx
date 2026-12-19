// Elementor section 61fd1d2 (sections of several page types). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Heading, Icon, Image, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { IconStepsData } from './types';

export default function IconSteps({ s, c }: SectionProps<IconStepsData>) {
  return (
    <Box id="61fd1d2" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="7db63cc" c={c}>
        <Text id="e8e489e" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="5bfb939" cls="elementor-widget__width-inherit" d={s.title} c={c} />
        <Text id="ddc5c0d" cls="elementor-widget__width-inherit" d={s.text} c={c} />
      </Box>
      <Box id="26bb5d4" c={c}>
        <Box id="7acccf0" settings='{"background_background":"classic"}' c={c}>
          <Box id="7ff01e4" settings='{"background_background":"classic"}' c={c}>
            <Heading id="38e86c7" d={s.title2} c={c} />
            <Text id="464aee0" d={s.text2} c={c} />
            <Box id="3b4f2e8" settings='{"background_background":"classic","position":"absolute"}' c={c}>
              <Icon id="3a46768" cls="elementor-view-default" d={s.icon} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="5e8b2eb" settings='{"background_background":"classic"}' c={c}>
          {s.photo && <Image id="86e2296" eager={1} d={s.photo} c={c} />}
          <Box id="e02da10" settings='{"background_background":"classic"}' c={c}>
            <Heading id="c8be2ee" d={s.title3} c={c} />
            <Text id="777d4cb" d={s.text3} c={c} />
            <Box id="de7ed6c" settings='{"background_background":"classic","position":"absolute"}' c={c}>
              <Icon id="dd02dae" cls="elementor-view-default" d={s.icon2} c={c} />
            </Box>
          </Box>
        </Box>
        <Box id="9c15813" settings='{"background_background":"classic"}' c={c}>
          <Box id="fdeb0d7" settings='{"background_background":"classic"}' c={c}>
            <Heading id="5bb6c67" d={s.title4} c={c} />
            <Text id="0a81415" d={s.text4} c={c} />
            <Box id="daed091" settings='{"background_background":"classic","position":"absolute"}' c={c}>
              <Icon id="553a2d0" cls="elementor-view-default" d={s.icon3} c={c} />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
