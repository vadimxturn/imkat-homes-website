// A single event's page in the client's own design (content/client-design.json; events made in the CMS have it too): the
// event, then the blocks all events share. The live layout is EventTemplate.tsx.
import shared from '@/content/event-layout/client.json';
import type { CityPageContext } from '@/components/sections/city-live/context';
import EventBenefits from '@/components/sections/event/Benefits';
import EventProjects from '@/components/sections/event/Projects';
import EventReviews from '@/components/sections/event/Reviews';
import ClientEventDetails from '@/components/sections/event-client/Details';
import ClientEventPackages from '@/components/sections/event-client/Packages';
import CommonFaq from '@/components/sections/shared/CommonFaq';
import ReviewsWall from '@/components/sections/shared/ReviewsWall';
import { getClientEvent } from '@/lib/data/clientEvents';
import { getSite, withSiteRating } from '@/lib/data/sites';
import { siteHref } from '@/lib/render/links';
import { polishHtml } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';

/** Elementor ids of the nine answers: the page styles set their font by id */
const ANSWERS = ['4b9e3d3', 'f01fba2', '05290dc', '87200a2', 'b9d5ec0', '85e9c5a', '94225f6', '610a854', '80920c4'];

export default function ClientEventTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const e = getClientEvent(path);
  if (!e) throw new Error(`ClientEventTemplate: no event at ${path}`);
  const site = getSite(e.site);
  const reno = e.site === 'reno';
  const c: CityPageContext = {
    polish: (html, eager) => polishHtml(reno ? renoCopy(html) : html, { site: e.site, wpBase, reno, eager }),
    rating: (figure, label) => withSiteRating(site, figure, label),
    reviews: (slot) => slot,
    classOf: () => undefined,
  };
  const polish = (html: string) => c.polish(html, 0);
  return (
    <div
      className={`elementor elementor-1175 elementor-location-single ${e.postId === undefined ? '' : `post-${e.postId} `}event type-event status-publish has-post-thumbnail hentry`}
      data-elementor-id="1175"
      data-elementor-post-type="elementor_library"
      data-elementor-type="single-post"
    >
      <ClientEventDetails e={e} c={c} />
      <EventBenefits e={e} c={c} />
      {reno ? <EventReviews e={e} c={c} /> : <ReviewsWall text={shared.reviewsText} polish={polish} />}
      <ClientEventPackages c={c} />
      <EventProjects e={e} c={c} />
      <CommonFaq ids={ANSWERS} head={shared.faqHead} questions={reno ? 'events-reno' : 'common'} site={site} t={(text) => text} href={(href) => siteHref(site, href)} polish={polish} />
    </div>
  );
}
