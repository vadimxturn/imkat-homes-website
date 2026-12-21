// The client's own sections of the home page and the ADU process page
import Eyebrow from '@/components/ui/Eyebrow';
import type { SectionProps } from '@/components/sections/live/context';
import type { FinancingData, InteriorData, IntroData, JourneyData, OpenHouseData } from '@/types/clientSections';
import { LineEyebrow, Phone, Photo, Points, TitleText } from './parts';

/** "From Backyard ADUs to Custom Builds": the promise, the figures, three photos and the accreditations */
export function Intro({ s, c }: SectionProps<IntroData>) {
  const [main, ...photos] = s.photos;
  const [first, ...more] = s.ctas;
  return (
    <section aria-labelledby="imk-intro-title" className="imk-intro" data-id="77a1ba6">
      <div className="imk-intro__inner">
        <div className="imk-intro__copy">
          <p className="imk-intro__eyebrow">{s.eyebrow}</p>
          <h2 className="imk-intro__title" id="imk-intro-title" dangerouslySetInnerHTML={{ __html: c.polish(s.title, 0) }} />
          <p className="imk-intro__text">{s.text}</p>
          <div className="imk-intro__ctas">
            <a className="imk-btn imk-btn--dark" href={c.hrefOf(first!.href)}>
              {first!.label} <span aria-hidden="true">→</span>
            </a>
            {more.map((cta) => (
              <a className="imk-btn imk-btn--ghost" href={c.hrefOf(cta.href)} key={cta.label}>
                {cta.label}
              </a>
            ))}
          </div>
          <dl className="imk-intro__stats">
            {s.stats.map((stat) => (
              <div key={stat.label}>
                {stat.star ? (
                  <dt>
                    {c.rating(stat.value, '★')}
                    <span aria-hidden="true" className="imk-star">
                      ★
                    </span>
                  </dt>
                ) : (
                  <dt>
                    <span className="elementor-counter-number" data-duration="1500" data-from-value="0" data-to-value={stat.value}>
                      {stat.value}
                    </span>
                    +
                  </dt>
                )}
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="imk-intro__media">
          <figure className="imk-intro__photo imk-intro__photo--main">
            <Photo d={main!} c={c} />
          </figure>
          {photos.map((photo) => (
            <figure className="imk-intro__photo" key={photo.src}>
              <Photo d={photo} c={c} />
            </figure>
          ))}
          <div className="imk-intro__badge">
            <span aria-hidden="true" className="imk-intro__badge-icon">
              <svg fill="none" height="22" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24" width="22">
                <path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </span>
            <span>
              <strong>{s.badge.title}</strong>
              <small>{s.badge.text}</small>
            </span>
          </div>
        </div>
      </div>
      <div aria-label="Accreditations and ratings" className="imk-intro__trust">
        <span className="imk-intro__trust-label">{s.trust.label}</span>
        {s.trust.logos.map((logo) => (
          <Photo d={logo} c={c} key={logo.src} />
        ))}
      </div>
    </section>
  );
}

/** Open houses: what a visit gives, and the next one (filled in by the page script) */
export function OpenHouse({ s, c }: SectionProps<OpenHouseData>) {
  const { head, ticket } = s;
  const events = c.hrefOf(ticket.href);
  return (
    <section aria-labelledby={head.id} className="imk-oh">
      <div className="imk-oh__inner">
        <div className="imk-oh__copy">
          <LineEyebrow of="imk-oh">{head.eyebrow}</LineEyebrow>
          <h2 className="imk-oh__title" id={head.id}>
            {head.title}
          </h2>
          <p className="imk-oh__text">{head.text}</p>
          <ol className="imk-oh__steps">
            {s.steps.map((step, i) => (
              <li key={step.title}>
                <b>{String(i + 1).padStart(2, '0')}</b>
                <span>
                  <strong>{step.title}</strong>
                  {step.text}
                </span>
              </li>
            ))}
          </ol>
          <div className="imk-oh__ctas">
            {s.ctas.map((cta, i) => (
              <a className={`imk-oh__btn${i ? '' : ' imk-oh__btn--light'}`} href={c.hrefOf(cta.href)} key={cta.label}>
                {cta.label}
              </a>
            ))}
          </div>
        </div>
        <div className="imk-oh__media">
          <Photo d={s.photo} c={c} />
          <a className="imk-oh__ticket" data-imk-next-event={events} href={events}>
            <span className="imk-oh__ticket-label">{ticket.label}</span>
            <span className="imk-oh__ticket-title">{ticket.title}</span>
            <span className="imk-oh__ticket-meta">{ticket.text}</span>
            <span aria-hidden="true" className="imk-oh__ticket-go">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

/** The interior packages and their brochure */
export const Interior = ({ s, c }: SectionProps<InteriorData>) => (
  <section aria-labelledby={s.head.id} className="imk-int">
    <div className="imk-int__inner">
      <div className="imk-int__media">
        <Photo d={s.photo} c={c} />
      </div>
      <div className="imk-int__copy">
        <LineEyebrow of="imk-int">{s.head.eyebrow}</LineEyebrow>
        <h2 className="imk-int__title" id={s.head.id}>
          {s.head.title}
        </h2>
        <p className="imk-int__text">{s.head.text}</p>
        <ul className="imk-int__pkgs">
          {s.packages.map((p) => (
            <li key={p.title}>
              <strong>{p.title}</strong>
              <span>{p.text}</span>
            </li>
          ))}
        </ul>
        <a className="imk-int__btn" href={c.hrefOf(s.cta.href)}>
          {s.cta.label}
        </a>
        <p className="imk-int__note">{s.note}</p>
      </div>
    </div>
  </section>
);

export const Financing = ({ s, c }: SectionProps<FinancingData>) => (
  <section aria-labelledby={s.head.id} className="imk-fin">
    <div className="imk-fin__inner">
      <div className="imk-fin__copy">
        <Eyebrow>{s.head.eyebrow}</Eyebrow>
        <h2 className="imk-fin__title" id={s.head.id}>
          {s.head.title}
        </h2>
        <p className="imk-fin__text">{s.head.text}</p>
        <Points points={s.points} />
        <div className="imk-fin__ctas">
          <a className="imk-fin__btn" href={c.hrefOf(s.cta.href)}>
            {s.cta.label} <span aria-hidden="true">→</span>
          </a>
          <span className="imk-fin__note">{s.note}</span>
        </div>
      </div>
      <Phone d={s.phone} c={c} />
    </div>
  </section>
);

/** The steps of a project along a line the page script draws between the points (`data-jrn-point`) */
export function Journey({ s, c }: SectionProps<JourneyData>) {
  const before = (phase: number) => s.phases.slice(0, phase).reduce((n, p) => n + p.steps.length, 0);
  return (
    <section aria-labelledby={s.head.id} className="imk-jrn" data-imk-journey="">
      <div className="imk-jrn__inner">
        <div className="imk-jrn__head">
          <Eyebrow>{s.head.eyebrow}</Eyebrow>
          <h2 className="imk-jrn__title" id={s.head.id}>
            {s.head.title}
          </h2>
          <p className="imk-jrn__lead">{s.head.text}</p>
        </div>
        <div className="imk-jrn__track">
          <svg aria-hidden="true" className="imk-jrn__svg" focusable="false">
            <path className="imk-jrn__line-bg" />
            <path className="imk-jrn__line" />
          </svg>
          {s.phases.flatMap((phase, p) => [
            <div className="imk-jrn__stop imk-jrn__phase" data-jrn-point="" key={phase.title}>
              <span className="imk-jrn__phase-tag">{`Phase ${p + 1}`}</span>
              <h3 className="imk-jrn__phase-title">{phase.title}</h3>
              <p className="imk-jrn__phase-text">{phase.text}</p>
            </div>,
            ...phase.steps.map((step, i) => {
              const n = before(p) + i + 1;
              const number = String(n).padStart(2, '0');
              return (
                <article className={`imk-jrn__step ${n % 2 ? 'is-left' : 'is-right'}`} key={step.title}>
                  <span aria-hidden="true" className="imk-jrn__node" data-jrn-point="">
                    {number}
                  </span>
                  <div className="imk-jrn__card">
                    <figure>
                      <Photo d={step.photo} c={c} />
                    </figure>
                    <div className="imk-jrn__body">
                      <p className="imk-jrn__num">{`Step ${number}`}</p>
                      <TitleText d={step} />
                    </div>
                  </div>
                </article>
              );
            }),
            phase.fact && (
              <div className="imk-jrn__stop imk-jrn__fact" data-jrn-point="" key={phase.fact.title}>
                <figure>
                  <Photo d={phase.fact.photo} c={c} />
                </figure>
                <div>
                  <p className="imk-jrn__fact-tag">{phase.fact.tag}</p>
                  <p className="imk-jrn__fact-title">{phase.fact.title}</p>
                  <p className="imk-jrn__fact-text">{phase.fact.text}</p>
                </div>
              </div>
            ),
          ])}
        </div>
      </div>
    </section>
  );
}
