// A block of the main home page, in the office's words
import CapturedHtml from '@/components/ui/CapturedHtml';
import type { OfficeSectionProps } from './context';
import type { OfficeBlockSection } from '@/types/templates';

export default function OfficeBlock({ section, ctx }: OfficeSectionProps<OfficeBlockSection>) {
  return <CapturedHtml html={ctx.polish(ctx.office.blocks[section.block]!)} name={`home ${section.block} block`} />;
}
