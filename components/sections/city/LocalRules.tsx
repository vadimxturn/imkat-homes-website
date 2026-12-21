import { bySentences } from '@/lib/text/paragraphs';
import type { CityRules } from '@/types/content';
import type { LocalRulesSection } from '@/types/templates';
import type { SectionProps } from './context';

/** "What You Can Build in …": the city's own ADU rules, one card per topic (content/extra/city-details.json).
 *  Cards, not an accordion (owner, 2026-12-21: it read as a second FAQ). Styles: custom.css ("City rules cards"). */
export default function LocalRules({ section, ctx: { city, t, href } }: SectionProps<LocalRulesSection>) {
  const rules = city.rules.local;
  const topics = rules ? section.topics.filter((topic) => rules[topic.key as keyof CityRules]) : [];
  if (!rules || !topics.length) return null;
  return (
    <section className="imk-svc-sec imk-rules" aria-labelledby="city-law">
      <div className="imk-svc__inner">
        <div className="imk-rules__head">
          <div>
            <p className="imk-eyebrow">{t(section.eyebrow)}</p>
            <h2 className="imk-svc__title" id="city-law">
              {t(section.title)}
            </h2>
            <p className="imk-svc__text">{t(section.text)}</p>
          </div>
          <div className="imk-rules__help">
            <strong>{section.help.title}</strong>
            <span>{section.help.text}</span>
            <a className="imk-svc__btn" href={href(section.help.link.href)}>
              {section.help.link.label} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="imk-rules__grid">
          {topics.map((topic, i) => (
            <article className="imk-rules__card" key={topic.key}>
              <span className="imk-rules__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{topic.title}</h3>
              {bySentences(rules[topic.key as keyof CityRules]!).map((p) => (
                <p key={p}>{p}</p>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
