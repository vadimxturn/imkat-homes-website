// The event itself in the client's design: photo, title, date, time and place, the reservation card (or, after the event,
// "This event is over"), then its text, list, host and map. public/wp/css/custom.css styles it (.imk-ev).
import type { ReactNode } from 'react';
import { EVENT_CSS, isOver } from '@/lib/events';
import { getSite } from '@/lib/data/sites';
import { upcomingNewEvents } from '@/lib/data/newEntries';
import { decode } from '@/lib/html/elements';
import * as draw from '@/lib/render/cityWidgets';
import { tagProps } from '@/lib/render/outer';
import type { CityPageContext } from '@/components/sections/city-live/context';
import type { ClientEventPage } from '@/types/event';
import EventForm from './Form';

const CALENDAR = (
  <>
    <rect height="16" rx="3" width="18" x="3" y="4.5" />
    <path d="M3 9.5h18M8 2.5v4M16 2.5v4" />
  </>
);
const CLOCK = (
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>
);
const PIN = (
  <>
    <path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </>
);
const CHECK = <path d="m5 12.5 4.5 4.5L19 7.5" />;

const Icon = ({ size, children }: { size: number; children: ReactNode }) => (
  <svg aria-hidden="true" className="imk-ev__ico" fill="none" height={size} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width={size}>
    {children}
  </svg>
);
const Value = ({ id, html }: { id: string; html: string }) => (
  <span className="imk-ev__v" data-id={id}>
    <span className="elementor-icon-box-title" dangerouslySetInnerHTML={{ __html: html }} />
  </span>
);

/** Date, time and place; `ids`: the ids of the values, which stand on the page twice */
function Facts({ e, size, ids: [date, start, end, place] }: { e: ClientEventPage; size: number; ids: [string, string, string, string] }) {
  return (
    <>
      <li>
        <Icon size={size}>{CALENDAR}</Icon>
        <Value id={date} html={e.date} />
      </li>
      <li>
        <Icon size={size}>{CLOCK}</Icon>
        <Value id={start} html={e.startTime} />
        <span className="imk-ev__dash">{e.endTime ? '–' : ''}</span>
        <Value id={end} html={e.endTime} />
      </li>
      <li>
        <Icon size={size}>{PIN}</Icon>
        <Value id={place} html={e.place} />
      </li>
    </>
  );
}

/** After the event, with a link to the next one that public/wp/js/site-extra.js fills in */
function PastCard({ e }: { e: ClientEventPage }) {
  // Reno's own list only when an event made in the CMS is still to come there; otherwise it is empty
  const list = e.site === 'reno' && upcomingNewEvents('reno').length ? '/reno/events/' : '/events/';
  const { phone } = getSite(e.site);
  return (
    <div className="imk-ev__card imk-ev__past">
      <h2 className="imk-ev__card-title">This event is over</h2>
      <p className="imk-ev__card-text">{`It took place on ${decode(e.date)}. We hold open houses and meetups regularly.`}</p>
      <a className="imk-ev__next" data-imk-ev-next={list} href={list} hidden>
        <small>Next event</small>
        <b />
        <span />
      </a>
      <a className="imk-ev__submit" href={list}>
        See upcoming events
      </a>
      <p className="imk-ev__fine">
        {'Questions? Call '}
        <a href={`tel:${phone.e164}`}>{phone.display}</a>
      </p>
    </div>
  );
}

const Block = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="imk-ev__block">
    <h2 className="imk-ev__h2">{title}</h2>
    {children}
  </div>
);

export default function ClientEventDetails({ e, c }: { e: ClientEventPage; c: CityPageContext }) {
  // right for events that are over when the site is built; site-extra.js adds "is-past" when one passes later
  const date = decode(e.date);
  const photo = (d: Parameters<typeof draw.photo>[0], eager: number) => <img {...tagProps(c.polish(draw.photo(d), eager), `photo ${d.src}`)} />;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: EVENT_CSS }} />
      <section className={`imk-ev${isOver(date) ? ' is-past' : ''}`} data-imk-date={date}>
        <div className="imk-ev__inner">
          <div className="imk-ev__top">
            <div className="imk-ev__media" data-id="2b6ca6f">
              {photo(e.photo, 1)}
            </div>
            <p className="imk-ev__eyebrow">
              <span />
              Free event · Limited spots
            </p>
            <p className="imk-ev__eyebrow imk-ev__past">
              <span />
              Past event
            </p>
            <div data-id="98dcb45">
              <h1 className="imk-ev__title" dangerouslySetInnerHTML={{ __html: e.title }} />
            </div>
            <ul className="imk-ev__facts">
              <Facts e={e} size={18} ids={['fb2ed63', '50cb236', '78f88ec', 'b537550']} />
            </ul>
          </div>
          <aside className="imk-ev__aside">
            <PastCard e={e} />
            <div className="imk-ev__card" id="rsvp">
              <h2 className="imk-ev__card-title">Reserve your spot</h2>
              <p className="imk-ev__card-text">Free to attend. Spots are limited, so save yours in under a minute.</p>
              <ul className="imk-ev__mini">
                <Facts e={e} size={16} ids={['903bd76', '61d7e85', '697414f', '0933c43']} />
              </ul>
              <EventForm e={e} />
            </div>
          </aside>
          <div className="imk-ev__rest">
            <Block title="About this event">
              <div className="imk-ev__intro" data-id="62789c8" dangerouslySetInnerHTML={{ __html: c.polish(e.introHtml, 0) }} />
            </Block>
            {e.learn && (
              <Block title="What you’ll learn">
                <ul className="imk-ev__learn">
                  {e.learn.map((point) => (
                    <li key={point}>
                      <Icon size={16}>{CHECK}</Icon>
                      <span dangerouslySetInnerHTML={{ __html: c.polish(point, 0) }} />
                    </li>
                  ))}
                </ul>
              </Block>
            )}
            {e.host && 'photo' in e.host.photo && (
              <Block title="Meet your host">
                <div className="imk-ev__host">
                  {photo({ src: e.host.photo.photo.src, alt: e.host.name, loading: 'lazy' }, 0)}
                  <div>
                    <strong>{e.host.name}</strong>
                    <span>{e.host.role}</span>
                    <p dangerouslySetInnerHTML={{ __html: c.polish(e.host.bio, 0) }} />
                  </div>
                </div>
              </Block>
            )}
            {e.mapAddress && (
              <Block title="Where it is">
                <div className="imk-ev__map">
                  <div data-id="249c4e3" dangerouslySetInnerHTML={{ __html: draw.map({ address: e.mapAddress, zoom: 11 }) }} />
                </div>
              </Block>
            )}
          </div>
        </div>
        <a className="imk-ev__bar" href="#rsvp">
          <span>Reserve your spot</span>
          <b>Free</b>
        </a>
      </section>
    </>
  );
}
