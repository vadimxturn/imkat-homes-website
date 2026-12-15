import { bySentences } from '@/lib/text/paragraphs';
import type { CityRules } from '@/types/content';
import type { LocalRulesSection } from '@/types/templates';
import type { SectionProps } from './context';

/** "What You Can Build in …": the city's own ADU rules, one topic per question (content/extra/city-details.json) */
export default function LocalRules({ section, ctx: { city, t, href } }: SectionProps<LocalRulesSection>) {
  const rules = city.rules.local;
  const topics = rules ? section.topics.filter((topic) => rules[topic.key as keyof CityRules]) : [];
  if (!rules || !topics.length) return null;
  return (
    <section className="imk-faq imk-city-law" aria-labelledby="city-law">
      <div className="imk-faq__inner">
        <div className="imk-faq__head">
          <p className="imk-faq__eyebrow">
            <span></span>
            {t(section.eyebrow)}
          </p>
          <h2 className="imk-faq__title" id="city-law">
            {t(section.title)}
          </h2>
          <p className="imk-faq__text">{t(section.text)}</p>
          <div className="imk-faq__help">
            <strong>{section.help.title}</strong>
            <span>{section.help.text}</span>
            <a className="imk-faq__btn" href={href(section.help.link.href)}>
              {section.help.link.label}
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="imk-faq__list">
          {topics.map((topic, i) => (
            <details className="imk-faq__item" name="imk-city-law" open={i === 0} key={topic.key}>
              <summary>
                <span>{topic.title}</span>
                <i aria-hidden="true" className="imk-faq__icon"></i>
              </summary>
              <div className="imk-faq__a imk-city-law__a">
                {bySentences(rules[topic.key as keyof CityRules]!).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
