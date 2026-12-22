// A single event's page (/events/…/ and /reno/events/…/), the same shape for both sites: the live event layout
// (Elementor 1175). lib/data/eventPages.ts reads and checks it.
import type { PagePath, SiteId } from './content';
import type { ButtonData, HeadingData, Html, ImageData, Photo, ProjectGridData } from './cityPageWidgets';
import type { Form } from './form';

/** The person who leads the event ("Meet the Experts") */
export interface EventHost {
  name: string;
  /** "IMKAT CEO" */
  role: string;
  bio: Html;
  photo: ImageData;
}

/** What every event page of a site shows around its own content (content/event-layout/shared.json) */
export interface EventShared {
  details: {
    /** On the page but hidden at every screen size, as on live */
    learnTitle: HeadingData;
    expertsTitle: HeadingData;
    rsvpTitle: HeadingData;
    rsvpNote: HeadingData;
    icons: { place: Html; time: Html; date: Html };
    /** The reservation form, without what it sends about the event */
    form: Omit<Form, 'sends'>;
  };
  benefits: {
    eyebrow: Html;
    title: HeadingData;
    text: Html;
    incomeTitle: HeadingData;
    incomeText: Html;
    spaceTitle: HeadingData;
    spaceText: Html;
    spacePhoto: ImageData;
    lifestyleTitle: HeadingData;
    lifestyleText: Html;
    processTitle: HeadingData;
    processText: Html;
    retirementTitle: HeadingData;
    retirementText: Html;
    valueTitle: HeadingData;
    valueText: Html;
  };
  packages: { title: HeadingData; text: Html; button: ButtonData; photo1: ImageData; photo2: ImageData };
  projects: { eyebrow: Html; title: HeadingData; titlePhone: HeadingData; text: Html; projects: ProjectGridData };
}

export interface EventPage {
  path: PagePath;
  site: SiteId;
  /** WordPress's number of the event, sent with every reservation */
  postId: number;
  /** As HTML, like the other texts */
  title: Html;
  /** "May 8, 2026" */
  date: Html;
  /** "11:00 am" */
  startTime: Html;
  endTime: Html;
  /** Where it is, as shown next to the pin */
  place: Html;
  /** The address the map shows; no map when empty */
  mapAddress: string;
  photo: Photo;
  introHtml?: Html;
  /** The second text block ("event_learn") */
  learnHtml?: Html;
  host?: EventHost;
  /** What the reservation form sends besides the visitor's details (plain text) */
  sends: { pageTitle: string; title: string };
  shared: EventShared;
}

/** An event page in the client's own design (content/client-design.json): the same event, drawn by components/sections/event-client/ */
export interface ClientEventPage extends Pick<EventPage, 'path' | 'site' | 'title' | 'date' | 'startTime' | 'endTime' | 'place' | 'mapAddress' | 'photo' | 'host' | 'sends'> {
  /** WordPress's number; an event made in the CMS has none */
  postId?: number;
  /** What the form names the event by: that number, or the last part of the page's address */
  formId: string;
  introHtml: Html;
  /** "What you'll learn" */
  learn?: Html[];
  shared: Pick<EventShared, 'benefits' | 'projects'>;
}
