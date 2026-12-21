// What each section holds (the events list). Written by scripts/live-pages.py.
import type { HeadingData } from '@/types/cityPageWidgets';
import type { EventsData } from '@/types/liveBlocks';

export interface AllEventsData {
  title: HeadingData;
  events: EventsData;
}
