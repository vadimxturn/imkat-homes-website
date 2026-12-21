// "Homeowners Love Building With IMKAT." (components/sections/shared/LiveReviews.tsx)
import LiveReviews from '@/components/sections/shared/LiveReviews';
import type { PackageSectionProps } from './context';

const IDS = { section: '953912e', widget: '33fded1' };

export default function PackageReviews({ pkg, polish }: PackageSectionProps) {
  return <LiveReviews ids={IDS} site={pkg.site} polish={polish} />;
}
