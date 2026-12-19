// Elementor section 97a4e2f (about us). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Counter, Heading, Icon, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { CommunityData } from './types';

export default function Community({ s, c }: SectionProps<CommunityData>) {
  return (
    <Box id="97a4e2f" cls="e-con-full e-flex e-con e-parent" c={c}>
      <Box id="91a166e" cls="e-grid e-con-full e-con e-child" c={c}>
        <Box id="98bc379" settings='{"background_background":"classic"}' c={c}>
          <Box id="f71fc27" c={c}>
            <Box id="7a42bfa" c={c}>
              <Text id="077e2fd" cls="elementor-widget__width-auto" d={s.eyebrow} c={c} />
              <Text id="57f875c" d={s.text} c={c} />
            </Box>
            <Icon id="98ba51b" cls="elementor-view-default" d={s.icon} c={c} />
          </Box>
        </Box>
        <Box id="42f1699" cls="e-grid e-con-boxed e-con e-child" c={c}>
          <Box id="8aa4e99" settings='{"background_background":"classic"}' c={c}>
            <Box id="20d371b" settings='{"background_background":"classic"}' c={c}>
              <Counter id="3a2bd34" d={s.counter} c={c} />
              <Text id="cf8dd64" d={s.text2} c={c} />
            </Box>
          </Box>
          <Box id="9b815a3" settings='{"background_background":"classic"}' c={c}>
            <Box id="8a5dfc7" c={c}>
              <Heading id="d8c3a8d" d={s.title} c={c} />
              <Text id="da82332" d={s.text3} c={c} />
            </Box>
            <Button id="99cff7a" cls="elementor-align-justify elementor-mobile-align-justify" d={s.button} c={c} />
          </Box>
          <Box id="197dad8" settings='{"background_background":"classic"}' c={c} />
        </Box>
      </Box>
    </Box>
  );
}
