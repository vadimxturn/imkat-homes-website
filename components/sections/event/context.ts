import type { CityPageContext } from '@/components/sections/city-live/context';
import type { EventPage, EventShared } from '@/types/event';

/** What every section of an event page gets: the event, and the fixes the site gives every widget */
export interface EventSectionProps {
  e: EventPage;
  c: CityPageContext;
}
/** The same for a section that shows only what all events share, on the live layout and in the client's design */
export interface SharedSectionProps<K extends keyof EventShared = never> {
  e: Pick<EventPage, 'site'> & { shared: Pick<EventShared, K> };
  c: CityPageContext;
}
