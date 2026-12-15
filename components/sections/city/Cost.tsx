import SectionHead from '@/components/ui/SectionHead';
import { calculatorFor, sharedPieces } from '@/lib/data/cityFragments';
import type { CostSection } from '@/types/templates';
import type { SectionProps } from './context';

export default function Cost({ section, ctx: { city, t, polish } }: SectionProps<CostSection>) {
  const calculator = calculatorFor(sharedPieces().calculator, section.selectCounty ? city.county : undefined, section.firstCounties);
  return (
    <section className="imk-svc-sec imk-svc-sec--cream" aria-labelledby="city-cost">
      <div className="imk-svc__inner imk-city-cost">
        <SectionHead eyebrow={t(section.eyebrow)} title={city.estimate.title} id="city-cost" text={city.estimate.text} />
        <div className="imk-city-calc" dangerouslySetInnerHTML={{ __html: polish(calculator) }} />
      </div>
    </section>
  );
}
