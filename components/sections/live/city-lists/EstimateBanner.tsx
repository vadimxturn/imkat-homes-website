// Elementor section 243c93d (the city lists of the offices). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Button, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { EstimateBannerData } from './types';
import EstimateCta from '@/components/ui/EstimateCta';
import { getSite } from '@/lib/data/sites';

const plain = (html: string): string => html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').trim();

export default function EstimateBanner({ s, c }: SectionProps<EstimateBannerData>) {
  // the page's data asks for the card design (owner, 2026-12-21: /cities/); the office city lists keep the live look
  if (s.design === 'card')
    return (
      <EstimateCta
        id="cities-cta"
        eyebrow={plain(s.eyebrow)}
        title={plain(s.title.html)}
        text={plain(s.text)}
        href={c.hrefOf(s.button.href ?? '#')}
        label={plain(s.button.label)}
        phone={getSite('main').phone}
      />
    );
  return (
    <Box id="243c93d" cls="adu-city-section adu-cities-estimate e-flex e-con-boxed e-con e-parent" c={c}>
      <Box id="21234090" cls="e-con-full adu-city-estimate__box e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
        <Text id="77958f62" cls="adu-city-badge elementor-widget__width-auto" d={s.eyebrow} c={c} />
        <Heading id="1c88befb" cls="adu-city-estimate__title" d={s.title} c={c} />
        <Text id="3d7e4578" cls="adu-city-estimate__text" d={s.text} c={c} />
        <Button id="65ea6aab" cls="adu-city-cta" d={s.button} c={c} />
      </Box>
    </Box>
  );
}
