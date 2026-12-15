import type { Event } from '@/types/event';

/** What every event section gets besides its own settings */
export interface EventContext {
  event: Event;
  /** The site's blocks every event page shows as captured, in page order */
  shared: string[];
  /** Fills the {tokens} of template text */
  t: (text: string) => string;
  /** The page fixes for a piece of captured or rich HTML (photo sizes, Reno copy); `eager` photos load at once */
  polish: (html: string, eager?: number) => string;
}

export interface EventSectionProps<S> {
  section: S;
  ctx: EventContext;
}
