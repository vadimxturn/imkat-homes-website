// The Google reviews (Elementor section of the city ad landing pages)
import { Box, Heading, Reviews, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { ReviewsBlockData } from '@/types/landingBlocks';

export default function LandingReviews({ s, c }: SectionProps<ReviewsBlockData>) {
  return (
    <Box id="5f425da4" cls="e-con-full ikl-reuse-1a08707f e-flex e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="4c34469d" c={c}>
        <Box id="62a80fe2" c={c}>
          <Box id="6eab5ec9" cls="e-con-full ikl-hd e-flex e-con e-child" c={c}>
            {s.pill ? (
              <Text id="76d2daea" cls="elementor-widget__width-auto elementor-hidden-mobile" d={s.pill} c={c} />
            ) : (
              <Heading id="7a80c72" cls="elementor-widget__width-auto ikl-eyebrow" d={s.title} c={c} />
            )}
            <Text id="30315680" cls="elementor-widget__width-auto elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-widescreen ikl-eb" d={s.text} c={c} />
            <Heading id="36d35d" cls="elementor-widget__width-inherit elementor-hidden-mobile" d={s.title2} c={c} />
            <Heading id="5bdf46f5" cls="elementor-widget__width-inherit elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-widescreen" d={s.title3} c={c} />
            <Text id="2bb6934" cls="elementor-widget__width-inherit" d={s.text2} c={c} />
          </Box>
          <Reviews id="284c537f" cls="elementor-widget__width-initial" d={s.reviews} c={c} />
        </Box>
      </Box>
    </Box>
  );
}
