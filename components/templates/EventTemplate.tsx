// A single event's page: the sections listed for its site in content/templates/event-page.json, in that order, filled
// with the event's content (lib/data/events.ts). The root keeps WordPress's classes, which the page styles use.
import type { ComponentType } from 'react';
import { getEvent } from '@/lib/data/events';
import { eventShared } from '@/lib/data/eventFragments';
import { eventPageTemplate } from '@/lib/templates/eventPage';
import { fillTokens } from '@/lib/text/tokens';
import { polishHtml } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import { fillReviews } from '@/lib/reviews';
import type { EventSection } from '@/types/templates';
import type { EventContext, EventSectionProps } from '@/components/sections/event/context';
import EventDetails from '@/components/sections/event/EventDetails';
import EventShared from '@/components/sections/event/EventShared';

type SectionComponent = ComponentType<EventSectionProps<never>>;
const SECTIONS: Record<EventSection['type'], SectionComponent> = {
  eventDetails: EventDetails,
  eventShared: EventShared,
};

export default function EventTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const event = getEvent(path);
  if (!event) throw new Error(`EventTemplate: no event at ${path}`);
  const template = eventPageTemplate(event.site);
  const reno = event.site === 'reno';
  const where = `content/templates/event-page.json (${path})`;
  const ctx: EventContext = {
    event,
    shared: eventShared(template.sharedFrom!),
    t: (text) => fillTokens(text, {}, where),
    // captured pieces get what a captured page gets (lib/content.js): the Reno copy and reviews, then the page fixes
    polish: (html, eager = 0) => polishHtml(reno ? fillReviews(renoCopy(html)) : html, { site: event.site, wpBase, reno, eager }),
  };
  return (
    <div className={event.rootClass} data-elementor-id="1175" data-elementor-post-type="elementor_library" data-elementor-type="single-post">
      {template.sections.map((section, i) => {
        const Section = SECTIONS[section.type] as ComponentType<EventSectionProps<typeof section>>;
        return <Section key={`${section.type}-${i}`} section={section} ctx={ctx} />;
      })}
    </div>
  );
}
