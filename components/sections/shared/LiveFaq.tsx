// "Frequently Asked Questions About ADUs" as on the live site: the head with its photo, which stays in view, and the
// questions beside it. The same block on event, project, model and package pages; only the Elementor ids differ, which
// the page styles use.
import { ButtonLink, Container, Widget } from '@/components/elementor/Elementor';
import { HOUSE } from '@/components/elementor/icons';
import { getFaq, type Faq, type FaqName } from '@/lib/data/faq';
import { siteHref } from '@/lib/render/links';
import { accordion, heading } from '@/lib/render/cityWidgets';
import { ACCORDION_ICONS, ACCORDION_LABEL } from './accordion';
import type { SiteSettings } from '@/types/site';

export interface LiveFaqIds {
  section: string;
  /** The column of the head, and the card in it */
  aside: string;
  card: string;
  title: string;
  text: string;
  contact: string;
  button: string;
  /** The column of the questions, and the accordion in it */
  list: string;
  accordion: string;
  /** Per question: the number in its id, its container, its text */
  items: readonly (readonly [item: string, container: string, text: string])[];
}

interface Props {
  ids: LiveFaqIds;
  /** A common set (content/faq/), or the page's own questions */
  questions: FaqName | Faq;
  /** The button's address, when not the site's contact page */
  contactHref?: string;
  site: SiteSettings;
  /** The contact page opens in a new tab */
  newTab?: boolean;
  /** Elementor's settings of the whole block, where a page gives it some (an entrance animation) */
  settings?: string;
  polish: (html: string) => string;
}

const CARD = '{"background_background":"classic","sticky":"top","sticky_on":["widescreen","desktop"],"sticky_parent":"yes","sticky_offset":40,"sticky_effects_offset":0,"sticky_anchor_link_offset":0}';
const ACCORDION = '{"default_state":"expanded","max_items_expended":"one","n_accordion_animation_duration":{"unit":"ms","size":400,"sizes":[]}}';

export default function LiveFaq({ ids, questions, contactHref, site, newTab = true, settings, polish }: Props) {
  const faq = typeof questions === 'string' ? getFaq(questions, site) : questions;
  if (faq.questions.length !== ids.items.length) throw new Error(`questions of the block ${ids.section}: it draws ${ids.items.length} questions, not ${faq.questions.length}`);
  const items = faq.questions.map((q, i) => {
    const [item, container, widget] = ids.items[i]!;
    return { ...q, item, container, widget, open: i === 0 };
  });
  return (
    <Container id={ids.section} level="parent" settings={settings}>
      <Container id={ids.aside}>
        <Container id={ids.card} settings={CARD}>
          <Widget id={ids.title} type="heading" html={polish(heading({ tag: 'h2', html: faq.title }))} />
          <Widget id={ids.text} type="text-editor" html={polish(faq.text)} />
          <Widget id={ids.contact} type="text-editor" html={polish(faq.contact)} />
          <Widget id={ids.button} type="button" extra={['elementor-align-justify', 'elementor-mobile-align-justify']}>
            <ButtonLink href={contactHref ?? siteHref(site, '/contact-us/')} label={faq.button} icon={HOUSE} newTab={newTab} />
          </Widget>
        </Container>
      </Container>
      <Container id={ids.list}>
        <Widget id={ids.accordion} type="n-accordion" name="nested-accordion" settings={ACCORDION} html={polish(accordion({ label: ACCORDION_LABEL, icons: ACCORDION_ICONS, items, schema: faq.schema || undefined }))} />
      </Container>
    </Container>
  );
}
