// What each section holds (careers). Written by scripts/live-pages.py.
import type { HeadingData, Html } from '@/types/cityPageWidgets';
import type { NoteData } from '@/types/liveBlocks';

export interface OpeningsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  note: NoteData;
}
