// What each section holds (the events list). Written by scripts/live-pages.py.
import type { HeadingData } from '@/types/cityPageWidgets';
import type { NoteData } from '@/types/liveBlocks';

export interface AllEventsData {
  title: HeadingData;
  note: NoteData;
}
