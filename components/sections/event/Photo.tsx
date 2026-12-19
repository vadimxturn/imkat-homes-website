// The event's photo (live event layout 1175).
import { Box, Image } from '@/components/sections/city-live/widgets';
import type { EventSectionProps } from './context';

export default function EventPhoto({ e, c }: EventSectionProps) {
  return (
    <Box id="8c3740f" cls="e-con-full e-flex e-con e-parent">
      <Image id="2b6ca6f" cls="elementor-widget elementor-widget-image" d={{ photo: e.photo }} eager={1} c={c} />
    </Box>
  );
}
