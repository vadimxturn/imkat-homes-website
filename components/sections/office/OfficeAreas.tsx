// The cities the office serves, in the office's own words
import Areas from '@/components/sections/shared/Areas';
import type { OfficeSectionProps } from './context';
import type { OfficeAreasSection } from '@/types/templates';

export default function OfficeAreas({ section, ctx }: OfficeSectionProps<OfficeAreasSection>) {
  const { office, t, href } = ctx;
  const { text, link, after } = section.empty;
  return (
    <Areas
      eyebrow={t(section.eyebrow)}
      title={office.areasHead.title}
      text={office.areasHead.text}
      suffix="0"
      cities={office.cities.map((city) => ({ ...city, href: city.href && href(city.href) }))}
      contactHref={href(link.href)}
      words={{ search: t(section.search), count: t(section.count), empty: t(text), ask: t(link.label), after: t(after), more: t(section.more) }}
    />
  );
}
