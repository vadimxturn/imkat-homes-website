// A single event's page (/events/…/, /reno/events/…/) as on https://imkatconstruction.com: the Elementor root of the live
// event layout (1175), then its sections in order, each drawn from the event's data (lib/data/eventPages.ts).
import type { ComponentType } from 'react';
import { getEventPage } from '@/lib/data/eventPages';
import { getSite, withSiteRating } from '@/lib/data/sites';
import { polishHtml } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import { homeReviews } from '@/lib/reviews';
import type { CityPageContext } from '@/components/sections/city-live/context';
import type { EventSectionProps } from '@/components/sections/event/context';
import EventPhoto from '@/components/sections/event/Photo';
import EventDetails from '@/components/sections/event/Details';
import EventTeam from '@/components/sections/event/Team';
import EventBenefits from '@/components/sections/event/Benefits';
import EventReviews from '@/components/sections/event/Reviews';
import EventPackages from '@/components/sections/event/Packages';
import EventProjects from '@/components/sections/event/Projects';
import EventFaq from '@/components/sections/event/Faq';

const SECTIONS: ComponentType<EventSectionProps>[] = [EventPhoto, EventDetails, EventTeam, EventBenefits, EventReviews, EventPackages, EventProjects, EventFaq];

export default function EventTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const event = getEventPage(path);
  if (!event) throw new Error(`EventTemplate: no event at ${path}`);
  const site = getSite(event.site);
  const reno = event.site === 'reno';
  const c: CityPageContext = {
    polish: (html, eager) => polishHtml(reno ? renoCopy(html) : html, { site: event.site, wpBase, reno, eager }),
    rating: (figure, label) => withSiteRating(site, figure, label),
    // the Reno pages show our copy of the Google reviews in the live page's empty slot, as everywhere on that site
    reviews: (slot) => (reno ? slot.replace('></div>', `>${homeReviews()}</div>`) : slot),
    classOf: () => undefined,
  };
  return (
    <div
      className={`elementor elementor-1175 elementor-location-single post-${event.postId} event type-event status-publish has-post-thumbnail hentry`}
      data-elementor-id="1175"
      data-elementor-post-type="elementor_library"
      data-elementor-type="single-post"
    >
      {SECTIONS.map((Section, i) => (
        <Section key={i} e={event} c={c} />
      ))}
    </div>
  );
}
