// "Homeowners Love Building With IMKAT." and the reviews slot (live event layout 1175).
import { Box, Heading, Reviews, SavedTemplate, Text } from '@/components/sections/city-live/widgets';
import type { EventSectionProps } from './context';

export default function EventReviews({ e, c }: EventSectionProps) {
  const s = e.shared.reviews;
  return (
    <Box id="4fae0f2" cls="e-con-full e-flex e-con e-parent">
      <SavedTemplate id="4ab81db" cls="elementor-widget elementor-widget-template" template="1442">
        <Box id="1a08707f" cls="e-con-full e-flex e-con e-parent">
          <Box id="ef3651a" cls="e-con-full e-flex e-con e-child">
            <Text id="3ad05692" cls="elementor-widget__width-auto elementor-widget elementor-widget-text-editor" d={s.eyebrow} c={c} />
            <Heading id="12ce4a04" cls="elementor-widget__width-inherit elementor-widget elementor-widget-heading" d={s.title} c={c} />
            <Text id="b0d96b" cls="elementor-widget__width-inherit elementor-widget elementor-widget-text-editor" d={s.text} c={c} />
          </Box>
          <Reviews id="f0314dc" cls="elementor-widget__width-initial elementor-widget elementor-widget-shortcode" d={{}} c={c} />
        </Box>
      </SavedTemplate>
    </Box>
  );
}
