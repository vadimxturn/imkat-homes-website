import SectionHead from '@/components/ui/SectionHead';
import type { OptionsSection, OptionLinkRule } from '@/types/templates';
import type { SectionProps } from './context';

// One drawing per card, in order: a house, two joined houses, a garage
const ICONS = [
  [<path key="a" d="M3 11 12 4l9 7" />, <path key="b" d="M5 10v10h14V10" />, <path key="c" d="M10 20v-5h4v5" />],
  [<path key="a" d="M2 12 8 7l6 5" />, <path key="b" d="M4 11v9h8v-9" />, <path key="c" d="M14 12l4-3 4 3v8h-8" />],
  [<path key="a" d="M3 10 12 4l9 6v10H3z" />, <path key="b" d="M7 20v-7h10v7M7 16h10" />],
];

function linkFor(title: string, rules: OptionLinkRule[]): OptionLinkRule {
  const rule = rules.find((r) => !r.match || new RegExp(r.match, 'i').test(title));
  if (!rule) throw new Error(`content/templates/city-page.json: no option link fits "${title}"; add a rule without "match"`);
  return rule;
}

export default function Options({ section, ctx: { city, t, href } }: SectionProps<OptionsSection>) {
  return (
    <section className="imk-svc-sec imk-svc-sec--cream" aria-labelledby="city-options">
      <div className="imk-svc__inner">
        <SectionHead eyebrow={t(section.eyebrow)} title={city.options.title} id="city-options" text={city.options.lead} />
        <ul className="imk-svc-grid imk-city-options">
          {city.options.items.map((option, i) => {
            const link = linkFor(option.title, section.links);
            return (
              <li key={option.title}>
                <span className="imk-svc-ico" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS[i % ICONS.length]}
                  </svg>
                </span>
                <h3>{option.title}</h3>
                <p>{option.text}</p>
                <a className="imk-svc__link" href={href(link.href)}>
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
