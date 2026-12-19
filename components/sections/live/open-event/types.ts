// What each section holds (the events overview). Written by scripts/live-pages.py.
import type { HeadingData, Html } from '@/types/cityPageWidgets';
import type { NoteData } from '@/types/liveBlocks';

export interface EventListData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  note: NoteData;
}
