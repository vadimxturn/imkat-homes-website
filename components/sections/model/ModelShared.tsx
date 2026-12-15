// A block every model page of the site shows as captured (lib/data/modelFragments.ts)
import CapturedHtml from '@/components/ui/CapturedHtml';
import { DESIGNER_TOKEN } from '@/lib/data/modelFragments';
import type { ModelSectionProps } from './context';
import type { ModelSharedSection } from '@/types/templates';

const attrValue = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export default function ModelShared({ section, ctx }: ModelSectionProps<ModelSharedSection>) {
  const html = ctx.shared[section.block].split(DESIGNER_TOKEN).join(attrValue(ctx.model.designerHref));
  return <CapturedHtml html={ctx.polish(html)} name={`model ${section.block} block`} />;
}
