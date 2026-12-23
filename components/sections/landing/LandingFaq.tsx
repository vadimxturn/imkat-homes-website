// The common questions, in Elementor's older accordion (public/wp/js/app.js opens and closes them)
import { widget } from '@/components/sections/city-live/widgets';
import { Box, Heading, Text } from '@/components/sections/live/widgets';
import type { SectionProps } from '@/components/sections/live/context';
import { esc } from '@/lib/render/cityWidgets';
import type { QuestionsData } from '@/types/landingBlocks';

const BACKGROUND = '{"background_background":"classic"}';
// Elementor numbers the parts of an accordion after its widget
const NUMBER = 122;
const icon = (state: string, name: string) => `<span class="elementor-accordion-icon-${state}"><i class="fas fa-${name}"></i></span>`;

const item = ({ question, answer }: QuestionsData['questions'][number], i: number): string => {
  const tab = i + 1;
  const [title, body] = [`elementor-tab-title-${NUMBER}${tab}`, `elementor-tab-content-${NUMBER}${tab}`];
  return (
    `<div class="elementor-accordion-item"><div aria-controls="${body}" aria-expanded="false" class="elementor-tab-title" data-tab="${tab}" id="${title}" role="button">` +
    `<span aria-hidden="true" class="elementor-accordion-icon elementor-accordion-icon-right">${icon('closed', 'plus')}${icon('opened', 'minus')}</span>` +
    `<a class="elementor-accordion-title" tabindex="0">${esc(question)}</a></div>` +
    `<div aria-labelledby="${title}" class="elementor-tab-content elementor-clearfix" data-tab="${tab}" id="${body}" role="region">${answer}</div></div>`
  );
};

export default function LandingFaq({ s, c }: SectionProps<QuestionsData>) {
  return (
    <Box id="1d19aa0f" as="section" cls="e-con-full e-flex e-con e-parent" settings={BACKGROUND} c={c}>
      <Box id="405f1990" c={c}>
        <Box id="5664d0dc" c={c}>
          <Heading id="7da8ddc6" cls="elementor-widget__width-auto ikl-eyebrow" d={s.title} c={c} />
          <Heading id="5e72aede" cls="elementor-hidden-mobile" d={s.title2} c={c} />
          <Heading id="40ff540" cls="elementor-hidden-desktop elementor-hidden-tablet" d={s.title3} c={c} />
          <Text id="2d1d2c32" cls="ikl-text elementor-hidden-mobile" d={s.text} c={c} />
        </Box>
        <Box id="522efee2" cls="e-con-full ikl-grow e-flex e-con e-child" c={c}>
          {widget('accordion', `<div class="elementor-accordion">${s.questions.map(item).join('')}</div>`, {
            id: '48c56988',
            cls: 'ikl-faq elementor-widget elementor-widget-accordion',
            d: s.questions,
            c,
          })}
        </Box>
      </Box>
    </Box>
  );
}
