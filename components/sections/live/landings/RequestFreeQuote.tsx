// Elementor section 212df65 (the ad landing pages). Written by scripts/live-pages.py; its content: content/live-pages/.
import { Box, Form, Heading, HtmlBlock, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import type { RequestFreeQuoteData } from './types';

export default function RequestFreeQuote({ s, c }: SectionProps<RequestFreeQuoteData>) {
  return (
    <Box id="212df65" cls="e-flex e-con-boxed e-con e-parent" settings='{"background_background":"classic"}' c={c}>
      <Box id="7ac26ba" settings='{"background_background":"classic"}' c={c}>
        <Box id="8781919" settings='{"background_background":"classic"}' c={c}>
          <Heading id="0d4537f" cls="elementor-widget-mobile__width-initial" d={s.title} c={c} />
          <Text id="7da76c1" d={s.text} c={c} />
        </Box>
        <Box id="04aec4c" cls="e-con-full ads-form-wrapper e-flex e-con e-child" settings='{"background_background":"classic"}' c={c}>
          <Form id="f7e1d25" whole="elementor-widget__width-initial form_multipale_step form_multiple_click_next finance_form elementor-button-align-stretch elementor-widget elementor-widget-global elementor-global-26559 elementor-widget-form" settings='{"step_next_label":"Continue ","step_previous_label":"Back","step_type":"icon_text","button_width":"100","step_icon_shape":"circle"}' d={s.form} c={c} />
          {s.html !== undefined && <HtmlBlock id="bb2cffd" d={s.html} c={c} />}
          {s.html2 !== undefined && <HtmlBlock id="b450ff6" d={s.html2} c={c} />}
        </Box>
      </Box>
    </Box>
  );
}
