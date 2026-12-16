// The event: photo, date, time and place, the reservation card (or "This event is over" once it has passed), what it is
// about, what visitors learn, the host, the map, and the reservation bar on phones. Classes and data-ids are the ones
// the event styles (custom.css) and site-extra.js use.
import { hostHtml } from '@/lib/render/eventParts';
import CapturedHtml from '@/components/ui/CapturedHtml';
import { CARD, FACT, mapSrc } from '@/lib/data/events';
import { EVENT_CSS, isOver, pastCard } from '@/lib/events';
import { copies, PAGE } from '@/lib/images';
import Icon from './Icon';
import type { EventSectionProps } from './context';
import type { EventDetailsSection } from '@/types/templates';
import type { Event } from '@/types/event';

// Elementor ids of the reservation form (WordPress template 1175, form afaa331)
const FORM = { postId: '1175', formId: 'afaa331' } as const;
const FIELD = 'elementor-field elementor-size-sm elementor-field-textual';

function Fact({ id, value }: { id: string; value: string }) {
  return (
    <span className="imk-ev__v" data-id={id}>
      <span className="elementor-icon-box-title">{value}</span>
    </span>
  );
}

function Facts({ event, ids, size, className }: { event: Event; ids: typeof FACT | typeof CARD; size: 16 | 18; className: string }) {
  return (
    <ul className={className}>
      <li>
        <Icon shape="calendar" size={size} />
        <Fact id={ids.date} value={event.date} />
      </li>
      <li>
        <Icon shape="clock" size={size} />
        <Fact id={ids.start} value={event.start} />
        <span className="imk-ev__dash">–</span>
        <Fact id={ids.end} value={event.end} />
      </li>
      <li>
        <Icon shape="pin" size={size} />
        <Fact id={ids.place} value={event.place} />
      </li>
    </ul>
  );
}

export default function EventDetails({ section, ctx: { event, t, polish } }: EventSectionProps<EventDetailsSection>) {
  const { reserve, headings } = section;
  const srcSet = copies(event.photo.src) || undefined;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: EVENT_CSS }} />
      <section className={`imk-ev${isOver(event.date) ? ' is-past' : ''}`} data-imk-date={event.date}>
        <div className="imk-ev__inner">
          <div className="imk-ev__top">
            <div className="imk-ev__media" data-id="2b6ca6f">
              <img alt={event.photo.alt} className="imk-ev__img" fetchPriority="high" sizes={srcSet && PAGE} src={event.photo.src} srcSet={srcSet} />
            </div>
            <p className="imk-ev__eyebrow">
              <span />
              {t(section.eyebrow)}
            </p>
            <p className="imk-ev__eyebrow imk-ev__past">
              <span />
              {t(section.pastEyebrow)}
            </p>
            <div data-id="98dcb45">
              <h1 className="imk-ev__title">{event.title}</h1>
            </div>
            <Facts event={event} ids={FACT} size={18} className="imk-ev__facts" />
          </div>
          <aside className="imk-ev__aside">
            <CapturedHtml html={polish(pastCard(event.date, event.site === 'reno'), 0)} name="past event card" />
            <div className="imk-ev__card" id="rsvp">
              <h2 className="imk-ev__card-title">{t(reserve.title)}</h2>
              <p className="imk-ev__card-text">{t(reserve.text)}</p>
              <Facts event={event} ids={CARD} size={16} className="imk-ev__mini" />
              <form aria-label={t(reserve.formName)} className="elementor-form imk-ev__form" method="post" name={t(reserve.formName)}>
                <input name="post_id" type="hidden" defaultValue={FORM.postId} />
                <input name="form_id" type="hidden" defaultValue={FORM.formId} />
                <input name="referer_title" type="hidden" defaultValue={event.form.refererTitle} />
                <input name="queried_id" type="hidden" defaultValue={event.form.queriedId} />
                <input className={FIELD} id="form-field-posttitle" name="form_fields[posttitle]" size={1} type="hidden" defaultValue={event.form.postTitle} />
                <input className={FIELD} id="form-field-event_id" name="form_fields[event_id]" size={1} type="hidden" defaultValue={event.form.eventId} />
                <input className={FIELD} id="form-field-turnx_vid" name="form_fields[turnx_vid]" size={1} type="hidden" />
                <div className="imk-ev__fields">
                  {reserve.fields.map((field) => (
                    <div key={field.key} className={`imk-ev__field${field.full ? ' imk-ev__field--full' : ''}`}>
                      <label htmlFor={`imk-ev-${field.key}`}>
                        {t(field.label)}
                        {field.required && (
                          <>
                            {' '}
                            <i>*</i>
                          </>
                        )}
                      </label>
                      <input autoComplete={field.autocomplete} id={`imk-ev-${field.key}`} name={`form_fields[${field.key}]`} placeholder={t(field.placeholder)} required={field.required} type={field.type} />
                    </div>
                  ))}
                </div>
                <button className="imk-ev__submit" type="submit">
                  {t(reserve.submit)}
                </button>
                <p className="imk-ev__fine">{t(reserve.fine)}</p>
              </form>
            </div>
          </aside>
          <div className="imk-ev__rest">
            <div className="imk-ev__block">
              <h2 className="imk-ev__h2">{t(headings.about)}</h2>
              <div className="imk-ev__intro" data-id="62789c8" dangerouslySetInnerHTML={{ __html: polish(event.introHtml, 0) }} />
            </div>
            {event.learn.length > 0 && (
              <div className="imk-ev__block">
                <h2 className="imk-ev__h2">{t(headings.learn)}</h2>
                <ul className="imk-ev__learn">
                  {event.learn.map((item) => (
                    <li key={item}>
                      <Icon shape="check" size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {event.host && (
              <div className="imk-ev__block">
                <h2 className="imk-ev__h2">{t(headings.host)}</h2>
                <CapturedHtml html={polish(hostHtml(event.host), 0)} name={`host of ${event.path}`} />
              </div>
            )}
            {event.mapAddress && (
              <div className="imk-ev__block">
                <h2 className="imk-ev__h2">{t(headings.map)}</h2>
                <div className="imk-ev__map">
                  <div data-id="249c4e3">
                    <div className="elementor-custom-embed">
                      <iframe aria-label={event.mapAddress} loading="lazy" src={mapSrc(event.mapAddress)} title={event.mapAddress} />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <a className="imk-ev__bar" href="#rsvp">
          <span>{t(section.bar.label)}</span>
          <b>{t(section.bar.price)}</b>
        </a>
      </section>
    </>
  );
}
