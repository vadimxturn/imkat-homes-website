// "Explore more completed ADU projects": the three projects live chose, or on the client's pages the matching homes
// (lib/buyerPages.js), as a row (computers) and a grid (phones)
import { tagProps } from '@/lib/render/outer';
import { Container, Heading, Widget } from '@/components/elementor/Elementor';
import CapturedHtml from '@/components/ui/CapturedHtml';
import { relatedCardsInner } from '@/lib/render/relatedCards';
import { CARD_ARROW, CARD_META, CARD_PIN } from './icons';
import type { ProjectExtras, ProjectSectionProps } from './context';
import type { RelatedProjectsSection } from '@/types/templates';

type Card = ProjectExtras['related'][number];

export default function RelatedProjects({ section, ctx }: ProjectSectionProps<RelatedProjectsSection>) {
  const cards = ctx.extras?.related ?? [];
  return (
    <Container id="4f92b63" level="parent">
      <Container id="7fe411f">
        <Widget id="f33e747" type="text-editor" extra={['elementor-widget__width-auto']}>
          {ctx.t(section.eyebrow)}
        </Widget>
        <Heading id="d8cd534" extra={['elementor-widget__width-inherit']}>
          {ctx.t(section.title)}
        </Heading>
        <Widget id="f7e50e3" type="text-editor" extra={['elementor-widget__width-inherit']}>
          {ctx.t(section.text)}
        </Widget>
      </Container>
      {cards.length ? (
        <Widget id="45c9319" type="shortcode" extra={['elementor-widget__width-inherit']}>
          <div className="elementor-shortcode">
            <div className="projects-wrapper related-projects-wrapper">
              {cards.map((card) => (
                <CapturedHtml key={card.href} html={ctx.polish(card.cardHtml)} name={`card of ${card.href}`} />
              ))}
            </div>
            <div className="projects-wrapper-new layout-mobile-grid related-projects-wrapper-mobile">
              {cards.map((card) => (
                <PhoneCard key={card.href} card={card} polish={ctx.polish} linkLabel={ctx.linkLabel} />
              ))}
            </div>
          </div>
        </Widget>
      ) : (
        // pages not of the client's design, and a project the card list does not have: the projects live chose
        <Widget id="45c9319" type="shortcode" extra={['elementor-widget__width-inherit']} html={ctx.polish(relatedCardsInner(ctx.project.related, section.cardLabels))} />
      )}
    </Container>
  );
}

function PhoneCard({ card, polish, linkLabel }: { card: Card; polish: (html: string) => string; linkLabel: (href: string) => string | undefined }) {
  const photo = card.cardHtml.match(/<img\b[^>]*>/)?.[0];
  if (!photo) throw new Error(`public/wp/cards.json: the card of ${card.href} has no photo`);
  // the computer card's photo; phones show two cards a row
  const img = tagProps(polish(photo.replace(/ sizes="[^"]*"/, ' sizes="50vw"')), `card of ${card.href}`);
  const meta = [card.size ? card.size.toLocaleString('en-US') : '', card.beds || '', card.baths || ''];
  return (
    <div className="project-item-mg">
      <div className="project-image-mg">
        {/* a photo without a description leaves the link nameless: name it after the project */}
        <a aria-label={img.alt ? undefined : linkLabel(card.href)} href={card.href}>
          <img {...img} />
        </a>
      </div>
      <div className="project-details-mg">
        <div className="project-title-row-mg">
          <h3 className="project-title-mg">
            <a href={card.href}>{card.name}</a>
          </h3>
          <a aria-label="View project" className="project-arrow-mg" href={card.href} dangerouslySetInnerHTML={{ __html: CARD_ARROW }} />
        </div>
        <div className="project-location-mg">
          <CapturedHtml html={CARD_PIN} name="location icon" />
          <p>{card.city}</p>
        </div>
        <div className="project-meta-mg">
          {meta.map((value, i) =>
            value ? (
              <span className="meta-item-mg" key={i}>
                <CapturedHtml html={CARD_META[i]!} name="card icon" /> {value}
              </span>
            ) : null,
          )}
        </div>
      </div>
    </div>
  );
}
