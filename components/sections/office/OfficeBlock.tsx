// A section of the main home page, in the office's words (lib/data/officeHomes.ts)
import LiveSection from '@/components/sections/live/LiveSection';
import { getSite } from '@/lib/data/sites';
import type { OfficeSectionProps } from './context';
import type { OfficeBlockSection } from '@/types/templates';

export default function OfficeBlock({ section, ctx }: OfficeSectionProps<OfficeBlockSection>) {
  if (ctx.office.omit?.includes(section.section)) return null;
  return <LiveSection page={ctx.office.page} name={section.section} c={ctx.live} site={getSite('main')} />;
}
