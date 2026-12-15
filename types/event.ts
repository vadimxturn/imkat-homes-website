// One event's page content (/events/…/ and /reno/events/…/), the same shape for both sites.
import type { PagePath, SiteId } from './content';

export interface Event {
  path: PagePath;
  site: SiteId;
  /** Classes WordPress put on the page's root (post id) */
  rootClass: string;
  title: string;
  photo: { src: string; alt: string };
  /** "May 8, 2026", as shown; also decides whether the event is over */
  date: string;
  /** "11:00 am" */
  start: string;
  end: string;
  /** Where it is, as shown next to the pin */
  place: string;
  /** "About this event": rich text as captured */
  introHtml: string;
  /** "What you'll learn": plain text, one item each */
  learn: string[];
  /** "Meet your host" block as captured (only the seminar has one) */
  hostHtml?: string;
  /** Address the map shows; no map when left out */
  mapAddress?: string;
  /** What the reservation form sends besides the visitor's details */
  form: { refererTitle: string; queriedId: string; postTitle: string; eventId: string };
}
