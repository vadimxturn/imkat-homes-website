// A block every city landing page shares (lib/data/landingFragments.ts), with the city's lines and layout
import CapturedHtml from '@/components/ui/CapturedHtml';
import { landingBlock } from '@/lib/data/landingFragments';
import type { LandingSectionProps } from './context';
import type { LandingBlockSection } from '@/types/templates';

export default function LandingBlock({ section, ctx }: LandingSectionProps<LandingBlockSection>) {
  const html = ctx.polish(landingBlock(section.block, ctx.entry, ctx.line));
  if (section.block !== 'scripts') return <CapturedHtml html={html} name={`landing ${section.block} block`} />;
  // the template's inline scripts, each as it was (the page script runs them)
  return (
    <>
      {[...html.matchAll(/<script type="text\/imkat-inline">([\s\S]*?)<\/script>/g)].map((m, i) => (
        <script key={i} type="text/imkat-inline" dangerouslySetInnerHTML={{ __html: m[1]! }} />
      ))}
    </>
  );
}
