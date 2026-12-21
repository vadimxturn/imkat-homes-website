// "Homeowners Love Building With IMKAT." as on the live site: a saved Elementor template (1442) that every page type
// places in its own containers (`ids`). The Reno pages show our copy of the Google reviews in the slot under it; on the
// main site's pages the slot is empty, as in the copies of live (an outside widget fills it there).
import intro from '@/content/reviews-intro.json';
import { Container, Heading, SavedTemplate, Widget } from '@/components/elementor/Elementor';
import { homeReviews } from '@/lib/reviews';
import type { SiteId } from '@/types/content';

const WIDE = ['elementor-widget__width-inherit'];

interface Props {
  ids: { section: string; widget: string };
  site: SiteId;
  /** Instead of the site's own sentence under the title */
  text?: string;
  /** Whether the slot shows our copy of the reviews */
  filled?: boolean;
  polish: (html: string) => string;
}

export default function LiveReviews({ ids, site, text = intro[site], filled = site === 'reno', polish }: Props) {
  return (
    <Container id={ids.section} level="parent">
      <SavedTemplate id={ids.widget} template="1442">
        <Container id="1a08707f" level="parent">
          <Container id="ef3651a">
            <Widget id="3ad05692" type="text-editor" extra={['elementor-widget__width-auto']}>
              <p>Testimonials</p>
            </Widget>
            <Heading id="12ce4a04" extra={WIDE}>
              Homeowners Love Building With IMKAT.
            </Heading>
            <Widget id="b0d96b" type="text-editor" extra={WIDE} html={polish(text)} />
          </Container>
          <Widget id="f0314dc" type="shortcode" extra={['elementor-widget__width-initial']} html={`<div class="elementor-shortcode">${filled ? polish(homeReviews()) : ''}</div>`} />
        </Container>
      </SavedTemplate>
    </Container>
  );
}
