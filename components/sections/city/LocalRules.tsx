import { bySentences } from '@/lib/text/paragraphs';
import type { CityRules } from '@/types/content';
import type { LocalRulesSection } from '@/types/templates';
import type { SectionProps } from './context';

/** "What You Can Build in …": the city's own ADU rules (content/extra/city-details.json). Owner, 2026-12-21: the old
 *  accordion read as a second FAQ, the cards as "a bunch of words". Now: the key numbers at a glance, then one topic at
 *  a time in tabs, each as short points. The numbers are read from the rules text with strict patterns only; a number
 *  that is not found is simply not shown. Tabs: initRuleTabs in public/wp/js/app.js. Styles: custom.css ("City rules"). */
type Rules = Partial<CityRules>;
const STATS: { key: keyof CityRules; rx: RegExp; label: string; unit: string }[] = [
  { key: 'detached', rx: /[Hh]eight (?:is|limit is|of|up to|limit of)\s*(\d{2}) ft/, label: 'Height limit, detached ADU', unit: 'ft' },
  { key: 'detached', rx: /(\d{1,2}) ft side and rear setbacks/, label: 'Side & rear setbacks', unit: 'ft' },
  { key: 'lot', rx: /junior ADU[^.]*?up to ([\d,]{3}) sq\.? ?ft/, label: 'Junior ADU inside the house', unit: 'sq ft' },
  { key: 'permit', rx: /within (\d{2}) days/, label: 'City decision on a complete application', unit: 'days' },
  { key: 'fees', rx: /(?:ADU|unit) of (\d{3}) sq\.? ?ft\.? or less is not charged|under (\d{3}) sq\.? ?ft[^.]*?(?:not charged|no impact)/, label: 'No impact fees at or under', unit: 'sq ft' },
];

function stats(rules: Rules) {
  const out: { value: string; unit: string; label: string }[] = [];
  for (const s of STATS) {
    const text = rules[s.key] ?? (s.key === 'detached' ? rules.lot : undefined) ?? '';
    const m = s.rx.exec(text) ?? (s.key === 'detached' ? s.rx.exec(rules.lot ?? '') ?? s.rx.exec(rules.permit ?? '') : null);
    const v = m?.slice(1).find(Boolean);
    if (v) out.push({ value: v, unit: s.unit, label: s.label });
  }
  return out;
}

export default function LocalRules({ section, ctx: { city, t, href } }: SectionProps<LocalRulesSection>) {
  const rules = city.rules.local;
  const topics = rules ? section.topics.filter((topic) => rules[topic.key as keyof CityRules]) : [];
  if (!rules || !topics.length) return null;
  const glance = stats(rules);
  return (
    <section className="imk-svc-sec imk-rules" aria-labelledby="city-law">
      <div className="imk-svc__inner">
        <div className="imk-rules__head">
          <div className="imk-rules__intro">
            <p className="imk-eyebrow">{t(section.eyebrow)}</p>
            <h2 className="imk-svc__title" id="city-law">
              {t(section.title)}
            </h2>
            <p className="imk-svc__text">{t(section.text)}</p>
          </div>
          {glance.length >= 2 && (
            <ul className="imk-rules__glance" aria-label={`${city.name} ADU rules at a glance`}>
              {glance.map((g) => (
                <li key={g.label}>
                  <strong>
                    {g.value}
                    <small>{g.unit}</small>
                  </strong>
                  <span>{g.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="imk-rules__tabs" data-imk-tabs>
          <div className="imk-rules__nav" role="tablist" aria-label="Rule topics">
            {topics.map((topic, i) => (
              <button
                type="button"
                role="tab"
                key={topic.key}
                id={`rule-tab-${topic.key}`}
                aria-controls={`rule-panel-${topic.key}`}
                aria-selected={i === 0}
                tabIndex={i === 0 ? 0 : -1}
                className="imk-rules__tab"
              >
                <span className="imk-rules__tab-num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {topic.title}
              </button>
            ))}
          </div>
          <div className="imk-rules__body">
          {topics.map((topic, i) => (
            <div
              role="tabpanel"
              key={topic.key}
              id={`rule-panel-${topic.key}`}
              aria-labelledby={`rule-tab-${topic.key}`}
              className="imk-rules__panel"
              hidden={i !== 0}
            >
              <h3>{topic.title}</h3>
              <ul>
                {bySentences(rules[topic.key as keyof CityRules]!, 1).map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
            <div className="imk-rules__help">
              <div>
                <strong>{section.help.title}</strong>
                <span>{section.help.text}</span>
              </div>
              <a className="imk-rules__help-btn" href={href(section.help.link.href)}>
                {section.help.link.label} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
