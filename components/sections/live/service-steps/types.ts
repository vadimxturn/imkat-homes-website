// What each section holds (ADU design, engineering, permits and pre-construction). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconData, IconListData, ImageData } from '@/types/cityPageWidgets';

export interface ProcessScrollData {
  html: Html;
  title: HeadingData;
  text: Html;
  text2: Html;
  items: {
    title: HeadingData;
    text: Html;
    text2: Html;
  }[];
}

export interface ProcessSliderData {
  eyebrow: Html;
  title: HeadingData;
  title2: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
    text: Html;
    text2: Html;
  }[];
}

export interface IntroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  photo: ImageData;
  text2?: Html;
  photo2?: ImageData;
  photo3?: ImageData;
  items?: {
    icon: IconData;
    title: HeadingData;
    text: Html;
  }[];
  icon?: IconData;
  title2?: HeadingData;
  text3?: Html;
  items2?: {
    icon: IconData;
    title: HeadingData;
    text: Html;
  }[];
}

export interface ReasonsData {
  eyebrow: Html;
  title: HeadingData;
  title2?: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
    text: Html;
  }[];
  title3: HeadingData;
  text2: Html;
  photo?: ImageData;
  photo2?: ImageData;
  title4: HeadingData;
  text3: Html;
  title5?: HeadingData;
  text4?: Html;
  title6?: HeadingData;
  text5?: Html;
  title7?: HeadingData;
  text6?: Html;
}

export interface HeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button: ButtonData;
  photo?: ImageData;
  list2?: IconListData;
  list3?: IconListData;
  photo2?: ImageData;
  list4?: IconListData;
  list5?: IconListData;
  photo3?: ImageData;
  list6?: IconListData;
  list7?: IconListData;
  photo4?: ImageData;
  list8?: IconListData;
  list9?: IconListData;
  title2: HeadingData;
  photo5: ImageData;
}

export interface NextStepsData {
  eyebrow: Html;
  title: HeadingData;
  title2?: HeadingData;
  text: Html;
  items: {
    icon: IconData;
    title: HeadingData;
    text: Html;
    button: ButtonData;
  }[];
}
