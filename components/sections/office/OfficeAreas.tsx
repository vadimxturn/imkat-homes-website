// The cities the office serves: a search box and a chip per city (the page script filters and folds the list)
import type { OfficeSectionProps } from './context';
import type { OfficeAreasSection } from '@/types/templates';

export default function OfficeAreas({ section, ctx }: OfficeSectionProps<OfficeAreasSection>) {
  const { office, t } = ctx;
  return (
    <section aria-labelledby="imk-areas-title0" className="imk-areas">
      <div className="imk-areas__inner">
        <div className="imk-areas__head">
          <div>
            <p className="imk-eyebrow">{t(section.eyebrow)}</p>
            <h2 className="imk-areas__title" id="imk-areas-title0">
              {office.areasHead.title}
            </h2>
            <p className="imk-areas__text">{office.areasHead.text}</p>
          </div>
          <div className="imk-areas__tools">
            <label className="imk-areas__search" htmlFor="imk-areas-q0">
              <svg aria-hidden="true" fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" viewBox="0 0 24 24" width="18">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input aria-label={t(section.search)} autoComplete="off" id="imk-areas-q0" placeholder={t(section.search)} type="search" />
            </label>
            <span className="imk-areas__count">
              <b>{office.cities.length}</b> {t(section.count)}
            </span>
          </div>
        </div>
        <ul className="imk-areas__grid">
          {office.cities.map((city) => (
            <li key={city.name}>
              {city.href ? (
                <a className="imk-areas__chip" href={ctx.href(city.href)}>
                  {city.name}
                  <span aria-hidden="true">→</span>
                </a>
              ) : (
                <span className="imk-areas__chip">{city.name}</span>
              )}
            </li>
          ))}
        </ul>
        <p className="imk-areas__empty" hidden>
          {t(section.empty.text)} <a href={ctx.href(section.empty.link.href)}>{t(section.empty.link.label)}</a>
          {t(section.empty.after)}
        </p>
        <button className="imk-areas__more" type="button">
          {t(section.more)}
        </button>
      </div>
    </section>
  );
}
