// Section "stats" of the live city layout 7699 (Elementor container 10673e0). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Counter, Heading, Image } from '@/components/sections/city-live/widgets';
import type { CityPageSections7699 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function StatsSection({ s, c }: { s: CityPageSections7699['stats']; c: CityPageContext }) {
  return (
    <Box id="10673e0" cls="e-con-full e-flex e-con e-parent">
      <Box id="5769bd7" cls="e-con-full elementor-hidden-desktop elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child">
        <Heading id="304fce4" cls="elementor-widget__width-initial elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
      </Box>
      <Box id="39a0c0c" cls="e-flex e-con-boxed e-con e-child">
        <Box id="7abb072" cls="e-grid e-con-full elementor-hidden-mobile e-con e-child">
          <Image id="ff0a027" cls="logo_three elementor-widget elementor-widget-image" eager={1} d={s.photo1} c={c} />
          <Image id="a76f19b" cls="logo_three elementor-widget elementor-widget-image" eager={1} d={s.photo2} c={c} />
          <Image id="a3ab4fe" cls="logo_three elementor-widget elementor-widget-image" d={s.photo3} c={c} />
          <Image id="febc83e" cls="elementor-widget elementor-widget-image" d={s.photo4} c={c} />
        </Box>
        <Box id="c8e7a92" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child">
          <Image id="ec2997c" cls="elementor-widget elementor-widget-image" d={s.photo1} c={c} />
          <Image id="f4f2e18" cls="elementor-widget elementor-widget-image" d={s.photo2} c={c} />
          <Image id="caba958" cls="elementor-widget elementor-widget-image" d={s.photo3} c={c} />
          <Image id="2b65768" cls="elementor-widget elementor-widget-image" d={s.photo4} c={c} />
        </Box>
      </Box>
      <Box id="77705a5" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="c024bbf" cls="e-grid e-con-full e-con e-child">
          <Box id="3ee0a01" cls="e-con-full e-flex e-con e-child" />
          <Box id="32e1459" cls="e-con-full e-flex e-con e-child" />
          <Box id="9e96fad" cls="e-con-full e-flex e-con e-child" />
          <Box id="fa528e5" cls="e-con-full e-flex e-con e-child" />
          <Box id="d9b9bef" cls="e-con-full e-flex e-con e-child" />
          <Box id="9ade687" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
            <Counter id="1005a2e" cls="elementor-widget elementor-widget-counter" d={s.counter1} c={c} />
          </Box>
        </Box>
        <Box id="068f4d5" cls="e-grid e-con-full e-con e-child">
          <Box id="7b3f4b1" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
            <Counter id="ee42ad1" cls="elementor-widget elementor-widget-counter" d={s.counter2} c={c} />
          </Box>
          <Box id="1a03f77" cls="e-con-full e-flex e-con e-child" />
          <Box id="ad30af0" cls="e-con-full e-flex e-con e-child" />
          <Box id="2100e72" cls="e-con-full e-flex e-con e-child" />
        </Box>
      </Box>
      <Box id="41c89fe" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="7d26a74" cls="e-con-full e-flex e-con e-child">
          <Box id="6800379" cls="e-con-full e-flex e-con e-child" />
          <Box id="d45263c" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
            <Counter id="c47642a" cls="elementor-widget elementor-widget-counter" d={s.counter1} c={c} />
          </Box>
        </Box>
        <Box id="47e900b" cls="e-con-full e-flex e-con e-child">
          <Box id="021cc50" cls="e-con-full e-flex e-con e-child" />
        </Box>
        <Box id="7a3e527" cls="e-con-full e-flex e-con e-child">
          <Box id="6f2417e" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
            <Counter id="53418cc" cls="elementor-widget elementor-widget-counter" d={s.counter2} c={c} />
          </Box>
          <Box id="2645348" cls="e-con-full e-flex e-con e-child" />
        </Box>
      </Box>
    </Box>
  );
}
