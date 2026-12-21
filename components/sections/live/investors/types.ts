// What each section holds (ADUs for investors). Written by scripts/live-pages.py.
import type { HeadingData, Html, IconListData, ImageData } from '@/types/cityPageWidgets';

export interface BuildingBeatsBuyingData {
  eyebrow: Html;
  title: HeadingData;
  title2: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
  }[];
  photo: ImageData;
  items2: {
    list: IconListData;
  }[];
  title3: HeadingData;
  items3: {
    list: IconListData;
  }[];
}

export interface GetBigReturnsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  title2: HeadingData;
  text2: Html;
  text3: Html;
  text4: Html;
  title3: HeadingData;
  text5: Html;
  title4: HeadingData;
  text6: Html;
  title5: HeadingData;
  title6: HeadingData;
  text7: Html;
}
