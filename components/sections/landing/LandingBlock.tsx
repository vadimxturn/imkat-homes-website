// A block every city landing page shares: its component, with the city's lines and layout (lib/data/landingBlocks.ts)
import type { ComponentType } from 'react';
import type { SectionProps } from '@/components/sections/live/context';
import { landingBlocks } from '@/lib/data/landingBlocks';
import type { LandingSectionProps } from './context';
import type { LandingBlockSection } from '@/types/templates';
import LandingCalculator from './LandingCalculator';
import LandingEstimate from './LandingEstimate';
import LandingFamily from './LandingFamily';
import LandingFaq from './LandingFaq';
import LandingFinancing from './LandingFinancing';
import LandingModels from './LandingModels';
import LandingProcess from './LandingProcess';
import LandingProjects from './LandingProjects';
import LandingProof from './LandingProof';
import LandingReasons from './LandingReasons';
import LandingReviews from './LandingReviews';
import LandingWhyImkat from './LandingWhyImkat';

/** The page's own scripts, each as it was (public/wp/js/app.js runs them) */
const Scripts = ({ s }: SectionProps<string[]>) => (
  <>
    {s.map((code, i) => (
      <script key={i} type="text/imkat-inline" dangerouslySetInnerHTML={{ __html: code }} />
    ))}
  </>
);

const BLOCKS: Record<LandingBlockSection['block'], ComponentType<SectionProps<never>>> = {
  proof: LandingProof,
  calculator: LandingCalculator,
  family: LandingFamily,
  reasons: LandingReasons,
  models: LandingModels,
  whyImkat: LandingWhyImkat,
  projects: LandingProjects,
  process: LandingProcess,
  financing: LandingFinancing,
  reviews: LandingReviews,
  faq: LandingFaq,
  estimate: LandingEstimate,
  scripts: Scripts,
};

export default function LandingBlock({ section, ctx }: LandingSectionProps<LandingBlockSection>) {
  const Block = BLOCKS[section.block] as ComponentType<SectionProps<unknown>>;
  return <Block s={landingBlocks(ctx.entry, ctx.line)[section.block]} c={ctx.live} />;
}
