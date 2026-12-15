// "Let's build your ADU" on posts (components/sections/shared/BuildCta.tsx)
import BuildCta, { type BuildCtaIds } from '@/components/sections/shared/BuildCta';
import type { PostSectionProps } from './context';
import type { PostCtaSection } from '@/types/templates';

const IDS: BuildCtaIds = {
  root: '03f0ac8',
  frame: '64ae0f3',
  wide: '32eecaa',
  phone: 'acb4d0b',
  layouts: {
    wide: { drawing: '8e46b9a', title: '5ddd1d1', text: 'ec29607', list: '83b1a66', button: '7583563', buttonAlign: 'elementor-mobile-align-justify' },
    phone: { drawing: 'e780407', title: '54aa963', text: 'fa38649', list: '500197f', button: 'a7e3541', buttonAlign: 'elementor-mobile-align-left' },
  },
};

export default function PostCta({ section, ctx }: PostSectionProps<PostCtaSection>) {
  return <BuildCta ids={IDS} fields={section} drawing={ctx.shared.drawing} t={ctx.t} href={ctx.href} />;
}
