import { calculatorHtml } from '@/lib/calculator/markup';
import { COUNTIES, PRESETS, START_SIZE } from '@/lib/calculator/pricing';
import type { CostSection } from '@/types/templates';
import type { SectionProps } from './context';

// The city's cost calculator, with the city's own heading inside it (as on the original WordPress city pages);
// Reno pages start on the city's county, with the Nevada counties first
export default function Cost({ section, ctx: { city, t } }: SectionProps<CostSection>) {
  const county = section.selectCounty && COUNTIES.some((c) => c.name === city.county) ? city.county : undefined;
  const html = calculatorHtml({
    head: { eyebrow: t(section.eyebrow), title: city.estimate.title, text: city.estimate.text, id: 'city-cost' },
    size: START_SIZE,
    presets: [...PRESETS],
    county,
    firstCounties: section.firstCounties,
  });
  return (
    <section className="imk-svc-sec imk-svc-sec--cream" aria-labelledby="city-cost">
      <div className="imk-svc__inner imk-city-cost" dangerouslySetInnerHTML={{ __html: html }} />
    </section>
  );
}
