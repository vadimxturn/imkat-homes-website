// What each section holds (careers). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconListData, ImageData } from '@/types/cityPageWidgets';
import type { NoteData } from '@/types/liveBlocks';

export interface JoinUsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button: ButtonData;
  text2: Html;
  photo: ImageData;
}

export interface OpeningsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  note: NoteData;
}
