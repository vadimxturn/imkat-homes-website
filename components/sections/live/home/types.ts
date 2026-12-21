// What each section holds (the home pages of the main site and Reno). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconListData, ImageData } from '@/types/cityPageWidgets';
import type { FloorPlansData } from '@/types/liveBlocks';

export interface BenefitCardsData {
  title: HeadingData;
  title2: HeadingData;
  title3: HeadingData;
  titles: {
    title: HeadingData;
  }[];
  title4: HeadingData;
  title5: HeadingData;
  titles2: {
    title: HeadingData;
  }[];
  html: Html;
  title6: HeadingData;
  title7: HeadingData;
  title8: HeadingData;
  title9: HeadingData;
  title10: HeadingData;
  title11: HeadingData;
  title12: HeadingData;
  title13: HeadingData;
  photo: ImageData;
  title14: HeadingData;
  title15: HeadingData;
  title16: HeadingData;
  title17: HeadingData;
  title18: HeadingData;
}

export interface HeroData {
  html: Html;
  eyebrow: Html;
  title: HeadingData;
  title2?: HeadingData;
  text: Html;
  button: ButtonData;
  button2: ButtonData;
  photo: ImageData;
  list: IconListData;
}

export interface GetOffCustomData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  button: ButtonData;
  photo: ImageData;
}

export interface ExploreModelsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  plans: FloorPlansData;
}

export interface ProcessStepsData {
  html: Html;
}
