// "Homeowners Love Building With IMKAT." (components/sections/shared/LiveReviews.tsx)
import LiveReviews from '@/components/sections/shared/LiveReviews';
import type { EventSectionProps } from './context';

const IDS = { section: '4fae0f2', widget: '4ab81db' };

export default function EventReviews({ e, c }: EventSectionProps) {
  return <LiveReviews ids={IDS} site={e.site} polish={(html) => c.polish(html, 0)} />;
}
