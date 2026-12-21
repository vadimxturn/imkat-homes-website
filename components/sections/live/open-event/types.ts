// What each section holds (the events overview). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html } from '@/types/cityPageWidgets';
import type { EventsData } from '@/types/liveBlocks';

export interface GetNotifiedAboutData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  button: ButtonData;
}

export interface FindEventNearData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  events: EventsData;
}
