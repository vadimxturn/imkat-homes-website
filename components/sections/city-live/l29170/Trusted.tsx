// Section "trusted" of the live city layout 29170 (Elementor container 206c86de). The structure is the live page's;
// the content of every widget comes from the page's data (content/city-pages/).
import { Box, Counter, Heading, Image, Text } from '@/components/sections/city-live/widgets';
import type { CityPageSections29170 } from '@/types/cityPage';
import type { CityPageContext } from '@/components/sections/city-live/context';

export default function TrustedSection({ s, c }: { s: CityPageSections29170['trusted']; c: CityPageContext }) {
  return (
    <Box id="206c86de" cls="e-con-full e-flex e-con e-parent">
      <Box id="497eb232" cls="e-flex e-con-boxed e-con e-child">
        <Heading id="33bcc5ae" cls="elementor-widget__width-initial elementor-widget elementor-widget-heading" d={s.heading1} c={c} />
        <Text id="fc3fb60" cls="adu-city-fs__text elementor-widget elementor-widget-text-editor" d={s.text1} c={c} />
      </Box>
      <Box id="4f09e5a8" cls="e-flex e-con-boxed e-con e-child">
        <Box id="5a9f6582" cls="e-grid e-con-full elementor-hidden-mobile e-con e-child">
          <Image id="3b24737f" cls="adu-city-fs__logo elementor-widget elementor-widget-image" eager={1} d={s.photo1} c={c} />
          <Image id="504279a0" cls="adu-city-fs__logo elementor-widget elementor-widget-image" eager={1} d={s.photo2} c={c} />
          <Image id="53965130" cls="adu-city-fs__logo elementor-widget elementor-widget-image" d={s.photo3} c={c} />
          <Image id="ea167a1" cls="adu-city-fs__logo elementor-widget elementor-widget-image" d={s.photo4} c={c} />
        </Box>
        <Box id="3c45eab6" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop elementor-hidden-tablet e-flex e-con e-child">
          <Image id="488723fd" cls="adu-city-fs__logo elementor-widget elementor-widget-image" d={s.photo1} c={c} />
          <Image id="3a61d812" cls="adu-city-fs__logo elementor-widget elementor-widget-image" d={s.photo2} c={c} />
          <Image id="2d7aaa03" cls="adu-city-fs__logo elementor-widget elementor-widget-image" d={s.photo3} c={c} />
          <Image id="3eff8305" cls="adu-city-fs__logo elementor-widget elementor-widget-image" d={s.photo4} c={c} />
        </Box>
      </Box>
      <Box id="44ad1eba" cls="e-con-full elementor-hidden-tablet elementor-hidden-mobile e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="687516fa" cls="e-grid e-con-full e-con e-child">
          <Box id="156b7f90" cls="e-con-full e-flex e-con e-child" />
          <Box id="7458deb7" cls="e-con-full e-flex e-con e-child" />
          <Box id="778d277f" cls="e-con-full e-flex e-con e-child" />
          <Box id="21b9ef35" cls="e-con-full e-flex e-con e-child" />
          <Box id="2e3ed50" cls="e-con-full e-flex e-con e-child" />
          <Box id="6ec7b7e2" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
            <Counter id="6f7cd935" cls="elementor-widget elementor-widget-counter" d={s.counter1} c={c} />
          </Box>
        </Box>
        <Box id="ee26387" cls="e-grid e-con-full e-con e-child">
          <Box id="da39742" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
            <Counter id="52371dca" cls="elementor-widget elementor-widget-counter" d={s.counter2} c={c} />
          </Box>
          <Box id="664e483f" cls="e-con-full e-flex e-con e-child" />
          <Box id="13659146" cls="e-con-full e-flex e-con e-child" />
          <Box id="294045c9" cls="e-con-full e-flex e-con e-child" />
        </Box>
      </Box>
      <Box id="389a532" cls="e-con-full elementor-hidden-widescreen elementor-hidden-desktop e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
        <Box id="40386ac9" cls="e-con-full e-flex e-con e-child">
          <Box id="63539acf" cls="e-con-full e-flex e-con e-child" />
          <Box id="1d267bad" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
            <Counter id="72bfcb0b" cls="elementor-widget elementor-widget-counter" d={s.counter1} c={c} />
          </Box>
        </Box>
        <Box id="5d43833e" cls="e-con-full e-flex e-con e-child">
          <Box id="486ec6cd" cls="e-con-full e-flex e-con e-child" />
        </Box>
        <Box id="63fad39e" cls="e-con-full e-flex e-con e-child">
          <Box id="1d67f5f2" cls="e-con-full e-flex e-con e-child" settings={"{\"background_background\":\"classic\"}"}>
            <Counter id="afc0ac4" cls="elementor-widget elementor-widget-counter" d={s.counter2} c={c} />
          </Box>
          <Box id="200a656c" cls="e-con-full e-flex e-con e-child" />
        </Box>
      </Box>
    </Box>
  );
}
