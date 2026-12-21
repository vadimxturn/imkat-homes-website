// "Get a Custom ADU Design Tailored to Your Property" (components/sections/shared/BuildCta.tsx)
import data from '@/content/package-pages.json';
import BuildCta, { type BuildCtaIds } from '@/components/sections/shared/BuildCta';
import type { PackageSectionProps } from './context';

const IDS: BuildCtaIds = {
  root: '4cce1c1',
  frame: '6baa4c3',
  wide: 'c086b74',
  phone: '9eadb96',
  layouts: {
    wide: { drawing: '6f3b0ec', title: '5723ccb', text: '7b61c51', list: 'de8dda7', button: 'c4fdaac', buttonAlign: 'elementor-mobile-align-justify' },
    phone: { drawing: '316956c', title: 'e04f6aa', text: '945391b', list: '9030d03', button: '4440177', buttonAlign: 'elementor-mobile-align-justify' },
  },
};

export default function PackageCta({ pkg, site }: PackageSectionProps) {
  const { title, text, points, button } = data.cta[pkg.site];
  const fields = { title, text, phoneText: text, wideParagraph: true, points, button: { label: button, href: site.quoteHref } };
  return <BuildCta ids={IDS} fields={fields} t={(s) => s} href={(href) => href} />;
}
