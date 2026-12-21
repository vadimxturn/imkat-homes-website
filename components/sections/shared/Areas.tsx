// The cities an office or the site serves: a search box and a chip per city (the page script filters and folds the list)
export interface AreasWords {
  search: string;
  /** After the number of cities */
  count: string;
  empty: string;
  ask: string;
  after: string;
  more: string;
}

const WORDS: AreasWords = {
  search: 'Find your city',
  count: 'cities served',
  empty: 'Don’t see your city?',
  ask: 'Ask us',
  after: ', we may still build there.',
  more: 'Show all cities',
};

interface Props {
  eyebrow: string;
  title: string;
  text: string;
  /** Ends the ids of the title and the search box */
  suffix: string;
  /** The city list of /cities/ instead of the home page's */
  directory?: boolean | undefined;
  cities: { name: string; href?: string | undefined }[];
  contactHref: string;
  words?: AreasWords;
}

export default function Areas({ eyebrow, title, text, suffix, directory, cities, contactHref, words = WORDS }: Props) {
  const [titleId, searchId] = [`imk-areas-title${suffix}`, `imk-areas-q${suffix}`];
  return (
    <section aria-labelledby={titleId} className={`imk-areas${directory ? ' imk-areas--cities' : ''}`}>
      <div className="imk-areas__inner">
        <div className="imk-areas__head">
          <div>
            <p className="imk-eyebrow">{eyebrow}</p>
            <h2 className="imk-areas__title" id={titleId}>
              {title}
            </h2>
            <p className="imk-areas__text">{text}</p>
          </div>
          <div className="imk-areas__tools">
            <label className="imk-areas__search" htmlFor={searchId}>
              <svg aria-hidden="true" fill="none" height="18" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" viewBox="0 0 24 24" width="18">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input aria-label={words.search} autoComplete="off" id={searchId} placeholder={words.search} type="search" />
            </label>
            <span className="imk-areas__count">
              <b>{cities.length}</b> {words.count}
            </span>
          </div>
        </div>
        <ul className="imk-areas__grid">
          {cities.map((city) => (
            <li key={city.name}>
              {city.href ? (
                <a className="imk-areas__chip" href={city.href}>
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
          {words.empty} <a href={contactHref}>{words.ask}</a>
          {words.after}
        </p>
        <button className="imk-areas__more" type="button">
          {words.more}
        </button>
      </div>
    </section>
  );
}
