// What each section holds (the home pages of the offices and Reno). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconListData, ImageData } from '@/types/cityPageWidgets';
import type { CityLinksData } from '@/types/liveBlocks';

export interface HeroData {
  html: Html;
  eyebrow: Html;
  title: HeadingData;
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

export interface AreasServedData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  cities: CityLinksData;
}

export interface ProcessTabsData {
  html: Html;
}
