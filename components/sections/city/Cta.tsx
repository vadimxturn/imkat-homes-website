import EstimateCta from '@/components/ui/EstimateCta';
import type { CtaSection } from '@/types/templates';
import type { SectionProps } from './context';

export default function Cta({ section, ctx: { city, site, t, href } }: SectionProps<CtaSection>) {
  return (
    <EstimateCta
      id="city-cta"
      eyebrow={t(section.eyebrow)}
      title={city.cta.title}
      text={city.cta.text}
      href={href(section.primary.href)}
      label={section.primary.label}
      phone={site.phone}
    />
  );
}
