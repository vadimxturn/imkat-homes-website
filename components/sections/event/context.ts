import type { CityPageContext } from '@/components/sections/city-live/context';
import type { EventPage } from '@/types/event';

/** What every section of an event page gets: the event, and the fixes the site gives every widget */
export interface EventSectionProps {
  e: EventPage;
  c: CityPageContext;
}
