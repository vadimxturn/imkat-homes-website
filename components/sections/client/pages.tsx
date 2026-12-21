// The client's legal pages and thank-you pages
import Eyebrow from '@/components/ui/Eyebrow';
import type { SectionProps } from '@/components/sections/live/context';
import { plain } from '@/lib/html/elements';
import type { LegalHeroData, LegalTextData, ThankYouData } from '@/types/clientSections';
import { Ctas, Photo } from './parts';

export const LegalHero = ({ s }: SectionProps<LegalHeroData>) => (
  <section aria-labelledby={s.head.id} className={`imk-legal-hero${s.offices ? ' imk-legal-hero--offices imk-legal-hero--center' : ''}`}>
    <div className="imk-svc__inner">
      <Eyebrow>{s.head.eyebrow}</Eyebrow>
      <h1 id={s.head.id}>{s.head.title}</h1>
      {s.head.text && <p className="imk-legal-hero__text">{s.head.text}</p>}
    </div>
  </section>
);

const HEADING = /<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g;

export const LegalText = ({ s, c }: SectionProps<LegalTextData>) => (
  <section className="imk-svc-sec imk-legal">
    <div className="imk-svc__inner imk-legal__grid">
      {s.contents && (
        <nav aria-label="On this page" className="imk-legal__toc">
          <p>On this page</p>
          <ol>
            {[...s.html.matchAll(HEADING)].map(([, id, title]) => (
              <li key={id}>
                <a href={`#${id}`}>{plain(title!)}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <article className="imk-legal__body" dangerouslySetInnerHTML={{ __html: c.polish(s.html, 0) }} />
    </div>
  </section>
);

export const ThankYou = ({ s, c }: SectionProps<ThankYouData>) => (
  <section className="imk-svc imk-ty" data-imk-ty="">
    <div className="imk-ty__inner">
      <div className="imk-ty__card">
        <span aria-hidden="true" className="imk-ty__check">
          <svg height="52" viewBox="0 0 52 52" width="52">
            <circle cx="26" cy="26" fill="none" r="24" stroke="currentColor" strokeWidth="2.5" />
            <path d="M15 27l7 7 15-16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
          </svg>
        </span>
        <Eyebrow>{s.head.eyebrow}</Eyebrow>
        <h1 className="imk-ty__title">{s.head.title}</h1>
        <p className="imk-ty__text">{s.head.text}</p>
        <p className="imk-ty__next">{s.next}</p>
        <ol className="imk-ty__steps">
          {s.steps.map((step, i) => (
            <li key={step.title}>
              <span className="imk-ty__n">{i + 1}</span>
              <div>
                <strong>{step.title}</strong>
                <span>{step.text}</span>
              </div>
            </li>
          ))}
        </ol>
        <Ctas ctas={s.ctas} c={c} />
      </div>
      <figure className="imk-ty__photo">
        <Photo d={s.photo} c={c} />
        <figcaption>
          <span aria-hidden="true" className="imk-svc__dot" />
          {s.caption}
        </figcaption>
      </figure>
    </div>
  </section>
);
