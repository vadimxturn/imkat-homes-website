// "Explore Our Interior Design Packages", with the brochure button (live event layout 1175).
import { Box, Button, Heading, Image, Text } from '@/components/sections/city-live/widgets';
import type { EventSectionProps } from './context';

export default function EventPackages({ e, c }: EventSectionProps) {
  const s = e.shared.packages;
  return (
    <Box id="19ba8b8" cls="e-flex e-con-boxed e-con e-parent">
      <Box id="98d714b" cls="e-con-full e-flex e-con e-child" settings='{"background_background":"classic"}'>
        <Box id="f2484ae" cls="e-con-full e-flex e-con e-child">
          <Heading id="7aa9242" cls="elementor-widget__width-initial elementor-widget elementor-widget-heading" d={s.title} c={c} />
          <Text id="bed97e6" cls="elementor-widget__width-inherit elementor-widget elementor-widget-text-editor" d={s.text} c={c} />
          <Button id="9a785ab" cls="elementor-align-justify elementor-mobile-align-justify elementor-widget__width-inherit elementor-widget elementor-widget-button" d={s.button} c={c} />
        </Box>
      </Box>
      <Image id="0110e24" cls="elementor-absolute elementor-hidden-mobile elementor-widget elementor-widget-image" settings='{"_position":"absolute"}' d={s.photo1} c={c} />
      <Image id="72968fd" cls="elementor-absolute elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet elementor-widget elementor-widget-image" settings='{"_position":"absolute"}' d={s.photo2} c={c} />
    </Box>
  );
}
