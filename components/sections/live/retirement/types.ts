// What each section holds (ADUs for retirement). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconListData, ImageData } from '@/types/cityPageWidgets';
import type { ModelCardsData } from '@/types/liveBlocks';

export interface ComparisonData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
  }[];
  items2: {
    title: HeadingData;
    list: IconListData;
    list2: IconListData;
    list3: IconListData;
    list4: IconListData;
    list5: IconListData;
    list6: IconListData;
    list7: IconListData;
    list8: IconListData;
    list9: IconListData;
    list10: IconListData;
  }[];
  photo: ImageData;
  items3: {
    list: IconListData;
  }[];
}

export interface CarePartnerData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
    text: Html;
  }[];
  title2: HeadingData;
  text2: Html;
  photo: ImageData;
  title3: HeadingData;
  text3: Html;
  title4: HeadingData;
  text4: Html;
  photo2: ImageData;
}

export interface ReasonsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
    text: Html;
  }[];
}

export interface SafetyFeaturesData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button: ButtonData;
  text2: Html;
  photo: ImageData;
}

export interface ClosingBannerData {
  eyebrow: Html;
  title: HeadingData;
  title2: HeadingData;
  text: Html;
  list: IconListData;
  button: ButtonData;
  photo: ImageData;
}

export interface HeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  list2: IconListData;
  photo: ImageData;
}

export interface ModelChoiceData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  models: ModelCardsData;
}
