// The client's service sections: hero, call to action, and the section bodies between them
import CapturedHtml from '@/components/ui/CapturedHtml';
import Eyebrow from '@/components/ui/Eyebrow';
import type { SectionProps } from '@/components/sections/live/context';
import * as draw from '@/lib/render/cityWidgets';
import { modelCards } from '@/lib/render/liveBlocks';
import type {
  CareCard, CareData, CasesData, CompareData, PhotoCardsData, ProjectRowData, RegionsData, ModelRowData, SplitData, StatsData, SvcCtaData, SvcHeroData,
} from '@/types/clientSections';
import { Checks, CtaLink, Ctas, Inner, Phone, Photo, Points, Section, TitleText } from './parts';

export function SvcHero({ s, c }: SectionProps<SvcHeroData>) {
  const { head, video } = s;
  const buttons = <Ctas ctas={s.ctas} c={c} />;
  const copy = (
    <div className="imk-svc-hero__copy">
      <Eyebrow>{head.eyebrow}</Eyebrow>
      <h1 className="imk-svc-hero__title" id={head.id}>
        {head.title}
      </h1>
      <p className="imk-svc-hero__text">{head.text}</p>
      {!video && buttons}
      {s.checks && <Checks checks={s.checks} look="hero" />}
      {s.points && <Points points={s.points} look="hero" />}
      {video && buttons}
      {s.rating && (
        <p className="imk-svc-hero__rating">
          <strong>{c.rating(s.rating.value, s.rating.text)}</strong> {s.rating.text}
        </p>
      )}
    </div>
  );
  if (video) {
    return (
      <section aria-labelledby={head.id} className="imk-svc-hero imk-svc-hero--center">
        <div className="imk-svc__inner">
          {copy}
          <div className="imk-svc-video" data-yt={video.youtube}>
            <Photo d={video.poster} c={c} />
          </div>
        </div>
      </section>
    );
  }
  return (
    <section aria-labelledby={head.id} className="imk-svc-hero">
      <div className="imk-svc__inner imk-svc-hero__inner">
        {copy}
        {s.phone && <Phone d={s.phone} c={c} />}
        {s.photo && (
          <div className="imk-svc-hero__media">
            <Photo d={s.photo} c={c} />
            {s.chip && (
              <div className={`imk-svc-hero__chip${s.chip.strong ? ' imk-svc-hero__chip--rent' : ''}`}>
                <span aria-hidden="true" className="imk-svc__dot" />
                {s.chip.strong ? (
                  <span>
                    <strong>{s.chip.strong}</strong> {s.chip.text}
                  </span>
                ) : (
                  s.chip.text
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export function SvcCta({ s, c }: SectionProps<SvcCtaData>) {
  return (
    <section aria-labelledby={s.head.id} className="imk-svc-cta">
      <div className="imk-svc__inner">
        <div className={`imk-svc-cta__box imk-svc-cta__box--img${s.person ? ' imk-svc-cta__box--person' : ''}`}>
          <div>
            {s.head.eyebrow && <Eyebrow>{s.head.eyebrow}</Eyebrow>}
            <h2 className="imk-svc-cta__title" id={s.head.id}>
              {s.head.title}
            </h2>
            {s.head.text && <p>{s.head.text}</p>}
            <Checks checks={s.checks} look="light" />
          </div>
          <Ctas ctas={s.ctas} c={c} light />
          <Photo d={s.photo} c={c} />
        </div>
      </div>
    </section>
  );
}

export function Split({ s, c }: SectionProps<SplitData>) {
  const { head } = s;
  return (
    <section aria-labelledby={head.id} className={`imk-svc-sec${s.tone ? ` imk-svc-sec--${s.tone}` : ''}`}>
      <div className="imk-svc__inner imk-svc-split">
        {s.photo && (
          <div className="imk-svc-split__media">
            <Photo d={s.photo} c={c} />
          </div>
        )}
        <div className="imk-svc-split__copy">
          <Eyebrow>{head.eyebrow}</Eyebrow>
          <h2 className="imk-svc__title" id={head.id}>
            {head.title}
          </h2>
          <p className="imk-svc__text">{head.text}</p>
          {s.benefits && (
            <ul className="imk-svc-benefits">
              {s.benefits.map((b) => (
                <li key={b.title}>
                  <strong>{b.title}</strong>
                  <span>{b.text}</span>
                </li>
              ))}
            </ul>
          )}
          {s.points && <Points points={s.points} look={s.white ? 'white' : undefined} />}
          <CtaLink cta={s.cta} c={c} />
        </div>
        {s.phone && <Phone d={s.phone} c={c} />}
      </div>
    </section>
  );
}

/** Three large photos with a title and a line */
export const PhotoGrid = ({ s, c }: SectionProps<PhotoCardsData>) => (
  <Section {...s} c={c}>
    <ul className="imk-svc-grid imk-svc-grid--cream imk-svc-grid--photo">
      {s.cards.map((card) => (
        <li key={card.title}>
          <Photo d={card.photo} c={c} />
          <div className="imk-svc-grid__body">
            <TitleText d={card} />
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

/** Who or what it is for: a photo, a title and a line */
export const PhotoList = ({ s, c }: SectionProps<PhotoCardsData>) => (
  <Section {...s} c={c}>
    <ul className="imk-who">
      {s.cards.map((card) => (
        <li key={card.title}>
          <Photo d={card.photo} c={c} />
          <div>
            <TitleText d={card} />
          </div>
        </li>
      ))}
    </ul>
  </Section>
);

/** The numbered steps of the work */
export const Steps = ({ s, c }: SectionProps<PhotoCardsData>) => (
  <Section {...s} c={c}>
    <ol className="imk-steps7">
      {s.cards.map((card, i) => (
        <li key={card.title}>
          <Photo d={card.photo} c={c} />
          <div>
            <span className="imk-steps7__n">{String(i + 1).padStart(2, '0')}</span>
            <TitleText d={card} />
          </div>
        </li>
      ))}
    </ol>
  </Section>
);

/** Finished projects: the cards are drawn with the projects' own data (polish: the CMS edits) */
function Projects({ s, c }: SectionProps<ProjectRowData>) {
  if (s.boxed) return <CapturedHtml html={c.polish(draw.projectGrid(s.projects), 0)} name="projects" />;
  return <div className="projects-wrapper" dangerouslySetInnerHTML={{ __html: c.polish(s.projects.cards.map((p) => draw.card(p, s.projects.icons)).join(''), 0) }} />;
}

export const ProjectRow = ({ s, c }: SectionProps<ProjectRowData>) => (
  <Section {...s} c={c}>
    <Projects s={s} c={c} />
  </Section>
);

/** The same row on the thank-you pages */
export const ThankYouProjects = ({ s, c }: SectionProps<ProjectRowData>) => (
  <section className="imk-svc imk-ty-proj" data-imk-ty-proj="">
    <div className="imk-svc-sec">
      <Inner head={s.head} c={c}>
        <Projects s={s} c={c} />
      </Inner>
    </div>
  </section>
);

export const ModelRow = ({ s, c }: SectionProps<ModelRowData>) => (
  <Section {...s} c={c}>
    <CapturedHtml html={c.polish(modelCards(s.models), 0)} name="models" />
  </Section>
);

export const Stats = ({ s, c }: SectionProps<StatsData>) => (
  <Section {...s} c={c}>
    <div className="imk-svc-statwrap">
      <Photo d={s.photo} c={c} />
      <ul className="imk-svc-stats">
        {s.stats.map((stat) => (
          <li key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

export function Compare({ s, c }: SectionProps<CompareData>) {
  const us = (i: number) => (i === s.columns.length - 1 ? 'is-us' : undefined);
  return (
    <Section {...s} c={c}>
      <div aria-label={s.label} className="imk-svc-compare" role="region" tabIndex={0}>
        <table>
          <thead>
            <tr>
              {s.columns.map((name, i) => (
                <th className={us(i)} key={name} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {s.rows.map(([name, ...values]) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {values.map((value, i) => (
                  <td className={us(i + 1)} key={i}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

/** What finished rentals earn */
export const Cases = ({ s, c }: SectionProps<CasesData>) => (
  <Section {...s} c={c}>
    <div className="imk-case">
      {s.cases.map((item) => (
        <article className="imk-case__card" key={item.title}>
          <Photo d={item.photo} c={c} />
          <div className="imk-case__body">
            <div className="imk-case__top">
              <h3>{item.title}</h3>
              <span className="imk-case__badge">
                {item.badge.text} <strong>{item.badge.value}</strong>
              </span>
            </div>
            <dl className="imk-case__specs">
              {item.specs.map((spec) => (
                <div key={spec.name}>
                  <dt>{spec.name}</dt>
                  <dd>{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </article>
      ))}
    </div>
  </Section>
);

/** The cities by region */
export const Regions = ({ s, c }: SectionProps<RegionsData>) => (
  <Section {...s} c={c}>
    <div className="imk-regions">
      {s.regions.map((region) => (
        <div className="imk-region" key={region.title}>
          <h3>{region.title}</h3>
          <ul>
            {region.cities.map((city) => (
              <li key={city.name}>{city.href ? <a href={c.hrefOf(city.href)}>{city.name}</a> : <span>{city.name}</span>}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <p className="imk-regions__note">
      {s.note.text}{' '}
      <a className="imk-svc__link" href={c.hrefOf(s.note.link.href)}>
        {s.note.link.label}
      </a>
    </p>
  </Section>
);

const CARE_PHOTO: Record<CareCard['kind'], string> = {
  offer: 'art', meals: 'cutout', bath: 'bg', home: 'bg', meds: 'cutout imk-bento__cutout--top', fin: 'cutout imk-bento__cutout--fin',
};

function CareTile({ card, c }: { card: CareCard; c: SectionProps<CareData>['c'] }) {
  const full = CARE_PHOTO[card.kind] === 'bg';
  const photo = <Photo d={{ ...card.photo, className: `imk-bento__${CARE_PHOTO[card.kind]}` }} c={c} decorative={card.kind === 'offer'} />;
  const photoFirst = full || card.kind === 'meds';
  return (
    <article className={`imk-bento__card${full ? ' imk-bento__card--photo' : ''} imk-bento__card--${card.kind}`}>
      {photoFirst && photo}
      {card.kind === 'offer' ? (
        <>
          <Eyebrow>{card.tag!}</Eyebrow>
          <TitleText d={card} />
          <CtaLink cta={card.link!} variant="light" c={c} />
        </>
      ) : (
        <div className="imk-bento__text">
          {card.tag && <span className="imk-bento__tag">{card.tag}</span>}
          <TitleText d={card} />
          {card.link && (
            <a className="imk-svc__link" href={c.hrefOf(card.link.href)}>
              {card.link.label}
            </a>
          )}
        </div>
      )}
      {!photoFirst && photo}
    </article>
  );
}

/** The assisted care cards of the retirement page */
export const Care = ({ s, c }: SectionProps<CareData>) => (
  <Section {...s} c={c}>
    <div className="imk-bento">
      {s.cards.map((card) => (
        <CareTile card={card} c={c} key={card.kind} />
      ))}
    </div>
  </Section>
);
