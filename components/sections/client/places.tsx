// Where IMKAT works: the office map and list, the cities, the contact page
import Areas from '@/components/sections/shared/Areas';
import EstimateCta from '@/components/ui/EstimateCta';
import Eyebrow from '@/components/ui/Eyebrow';
import type { SectionProps } from '@/components/sections/live/context';
import type { getSite } from '@/lib/data/sites';
import type { AreasData, ContactData, CoverageData, EstimateCardData, OfficeListData, OfficeMapData } from '@/types/clientSections';
import { Ctas, LineEyebrow } from './parts';

/** The map itself is drawn by the page script from `data-offices` */
export const OfficeMap = ({ s, c }: SectionProps<OfficeMapData>) => (
  <section aria-label="Map of IMKAT offices" className="imk-svc-sec imk-offmap-sec">
    <div className="imk-svc__inner">
      <div aria-label={s.label} className="imk-offmap" data-offices={JSON.stringify(s.offices)} id="imk-offices-map" role="img" />
      <ul className="imk-offmap__legend">
        {s.offices.map((office) => (
          <li key={office.name}>
            <a href={c.hrefOf(office.url)}>
              <span aria-hidden="true" />
              {office.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const OfficeList = ({ s, c }: SectionProps<OfficeListData>) => (
  <section className="imk-svc-sec">
    <div className="imk-svc__inner">
      <ul className="imk-offices">
        {s.offices.map((office) => (
          <li className="imk-office" key={office.name}>
            <div className="imk-office__map">
              <iframe loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={office.map} title={`Map: ${office.name}`} />
            </div>
            <div className="imk-office__body">
              <Eyebrow>{office.eyebrow}</Eyebrow>
              <h2>{office.name}</h2>
              <p>{office.text}</p>
              <p className="imk-office__addr">
                <strong>{office.address}</strong>
                <br />
                {office.visit}
              </p>
              <ul className="imk-office__hours">
                {office.hours.map((line) => (
                  <li key={line.days}>
                    <span>{line.days}</span>
                    <strong>{line.time}</strong>
                  </li>
                ))}
              </ul>
              <Ctas ctas={office.ctas} c={c} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const Coverage = ({ s, c }: SectionProps<CoverageData>) => (
  <section aria-labelledby={s.head.id} className="imk-cov imk-cov--v2">
    <div className="imk-cov__inner">
      <div className="imk-cov__stage">
        <div
          aria-label={s.label}
          className="imk-cov__map"
          data-offices={JSON.stringify(s.offices.map(({ name, lat, lng, addr, url }) => ({ name, lat, lng, addr, url })))}
          id="imk-cov-map"
          role="img"
        />
        <div className="imk-cov__card">
          <Eyebrow>{s.head.eyebrow}</Eyebrow>
          <h2 className="imk-cov__title" id={s.head.id}>
            {s.head.title}
          </h2>
          <p className="imk-cov__text">{s.head.text}</p>
          <div className="imk-cov__stats">
            {s.stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="imk-cov__offices">
        {s.offices.map((office) => (
          <article className="imk-cov__office" key={office.name}>
            <p className="imk-cov__office-tag">Office</p>
            <h3>{office.name}</h3>
            <p className="imk-cov__office-addr">{office.addr}</p>
            <p className="imk-cov__office-serves">{office.serves}</p>
            <p className="imk-cov__office-links">
              {/* owner, 2026-12-21: one button, "Visit Website"; no Directions link */}
              <a href={c.hrefOf(office.url)}>
                Visit Website <span aria-hidden="true">→</span>
              </a>
            </p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const CityAreas = ({ s, c }: SectionProps<AreasData>) => (
  <Areas
    {...s.head}
    text={s.head.text!}
    suffix={s.suffix}
    directory={s.directory}
    cities={s.cities.map((city) => ({ ...city, href: city.href && c.hrefOf(city.href) }))}
    contactHref={c.hrefOf(s.contactHref)}
  />
);

const HIDDEN = 'elementor-field elementor-size-sm elementor-field-textual';

/** The contact page. The form is sent by the page script, like every form of the site */
export function Contact({ s, c }: SectionProps<ContactData>) {
  const { head, form } = s;
  const fixed = { post_id: form.post, form_id: form.id, referer_title: form.pageTitle, queried_id: form.post };
  return (
    <section aria-labelledby={head.id} className="imk-contact">
      <div className="imk-contact__inner">
        <div className="imk-contact__intro">
          <LineEyebrow of="imk-contact">{head.eyebrow}</LineEyebrow>
          <h1 className="imk-contact__title" id={head.id}>
            {head.title}
          </h1>
          <p className="imk-contact__text">{head.text}</p>
          <div className="imk-contact__list">
            {s.items.map((item) => (
              <a className="imk-contact__item" href={c.hrefOf(item.href)} key={item.label} {...(item.newTab && { rel: 'noopener', target: '_blank' })}>
                <span aria-hidden="true" className="imk-contact__icon" dangerouslySetInnerHTML={{ __html: item.icon }} />
                <span className="imk-contact__body">
                  <small>{item.label}</small>
                  <strong>{item.value}</strong>
                  <em>{item.text}</em>
                </span>
              </a>
            ))}
          </div>
        </div>
        <div className="imk-contact__map">
          <iframe loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={s.map.src} title={s.map.title} />
        </div>
        <div className="imk-contact__card">
          <h2 className="imk-contact__card-title">{s.card.title}</h2>
          <p className="imk-contact__card-text">{s.card.text}</p>
          <form aria-label={form.name} className="elementor-form imk-contact__form" method="post" name={form.name}>
            {Object.entries(fixed).map(([name, value]) => (
              <input key={name} name={name} type="hidden" value={value} />
            ))}
            {form.hidden.map((field) => (
              <input className={HIDDEN} id={`form-field-${field.name}`} key={field.name} name={`form_fields[${field.name}]`} size={1} type="hidden" value={field.value} />
            ))}
            <div className="imk-contact__fields">
              {form.fields.map((field) => {
                const input = { id: field.id, name: `form_fields[${field.name}]`, placeholder: field.placeholder, required: field.required };
                return (
                  <div className={`imk-contact__field${field.half ? ' imk-contact__field--half' : ''}`} key={field.name}>
                    <label htmlFor={field.id}>
                      {field.label}
                      {field.required && (
                        <>
                          {' '}
                          <i aria-hidden="true">*</i>
                        </>
                      )}
                    </label>
                    {field.type ? <input {...input} autoComplete={field.autocomplete} type={field.type} /> : <textarea {...input} rows={4} />}
                  </div>
                );
              })}
            </div>
            <button className="imk-contact__submit" type="submit">
              {form.submit}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/** The estimate card at the bottom of the city lists (owner, 2026-12-21), with the phone number of the page's own site */
export const EstimateCard = ({ s, c, site }: SectionProps<EstimateCardData> & { site: ReturnType<typeof getSite> }) => (
  <EstimateCta id="cities-cta" eyebrow={s.eyebrow} title={s.title} text={s.text} href={c.hrefOf(s.button.href)} label={s.button.label} phone={site.phone} />
);
