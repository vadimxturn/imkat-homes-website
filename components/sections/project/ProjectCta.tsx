// "Let's build your ADU" on project pages (components/sections/shared/BuildCta.tsx)
import BuildCta, { type BuildCtaIds } from '@/components/sections/shared/BuildCta';
import type { ProjectSectionProps } from './context';
import type { ProjectCtaSection } from '@/types/templates';

const IDS: BuildCtaIds = {
  root: '5f03f22',
  frame: '63003cf',
  wide: 'f2136dd',
  phone: 'ad01e8c',
  layouts: {
    wide: { drawing: 'b680439', title: '33b5e12', text: '2fed7f8', list: '15c30e4', button: '61ad38b', buttonAlign: 'elementor-mobile-align-justify' },
    phone: { drawing: 'f9b8639', title: '8c906f8', text: 'f17048b', list: 'e93ae50', button: 'a2640e5', buttonAlign: 'elementor-mobile-align-justify' },
  },
};

export default function ProjectCta({ section, ctx }: ProjectSectionProps<ProjectCtaSection>) {
  return <BuildCta ids={IDS} fields={section} drawing={ctx.shared.drawing} t={(text) => ctx.t(text)} href={ctx.href} />;
}
