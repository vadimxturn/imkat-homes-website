// What each section holds (the second home page). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconListData, ImageData } from '@/types/cityPageWidgets';
import type { FloorPlansData } from '@/types/liveBlocks';

export interface HeroData {
  html: Html;
  eyebrow: Html;
  title: HeadingData;
  title2: HeadingData;
  text: Html;
  button: ButtonData;
  button2: ButtonData;
  photo: ImageData;
  list: IconListData;
}

export interface OfferData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  button: ButtonData;
  photo: ImageData;
}

export interface FloorPlanCardsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  plans: FloorPlansData;
}

export interface ProcessTabsData {
  html: Html;
}
