// What each section holds (ADU financing). Written by scripts/live-pages.py.
import type { HeadingData, Html, IconBoxData, IconListData, ImageData } from '@/types/cityPageWidgets';

export interface SideBySideData {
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
    title: HeadingData;
    list: IconListData;
    list2: IconListData;
    list3: IconListData;
    list4: IconListData;
    list5: IconListData;
    title2: HeadingData;
  }[];
}

export interface FindRightFinancingData {
  eyebrow: Html;
  title: HeadingData;
  title2: HeadingData;
  text: Html;
  items: {
    card: IconBoxData;
    eyebrow: Html;
    list: IconListData;
  }[];
  items2: {
    card: IconBoxData;
    list: IconListData;
  }[];
  card: IconBoxData;
  items3: {
    card: IconBoxData;
    list: IconListData;
  }[];
}

export interface FinancialFlexibilityEveryData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  title2: HeadingData;
  text2: Html;
  photo: ImageData;
  title3: HeadingData;
  text3: Html;
  title4: HeadingData;
  text4: Html;
  photo2: ImageData;
  title5: HeadingData;
  photo3: ImageData;
  title6: HeadingData;
  text5: Html;
}

export interface CouldPayFinancingData {
  eyebrow: Html;
  title: HeadingData;
  title2: HeadingData;
  text: Html;
  title3: HeadingData;
  title4: HeadingData;
  text2: Html;
  list: IconListData;
  photo: ImageData;
  title5: HeadingData;
  text3: Html;
  list2: IconListData;
  title6: HeadingData;
}
