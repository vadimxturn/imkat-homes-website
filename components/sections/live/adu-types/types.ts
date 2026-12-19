// What each section holds (attached, detached and pool house ADUs). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconData, IconListData, ImageData, ModelsData } from '@/types/cityPageWidgets';

export interface FeaturesData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items?: {
    title: HeadingData;
    text: Html;
    icon: IconData;
  }[];
  items2?: {
    title: HeadingData;
    text: Html;
    icon: IconData;
  }[];
  items3?: {
    title: HeadingData;
    text: Html;
    icon: IconData;
  }[];
}

export interface StepCardsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
  items2: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
  items3?: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
  items4?: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
}

export interface PoolHouseUsesData {
  html: Html;
  title: HeadingData;
  text: Html;
  icon: IconData;
  title2: HeadingData;
  text2: Html;
  icon2: IconData;
  items: {
    title: HeadingData;
    text: Html;
    icon: IconData;
  }[];
}

export interface HeroData {
  eyebrow: Html;
  title?: HeadingData;
  text?: Html;
  title2?: HeadingData;
  text2?: Html;
  text3?: Html;
  text4: Html;
  list: IconListData;
  button: ButtonData;
  photo?: ImageData;
  list2?: IconListData;
  photo2?: ImageData;
  list3?: IconListData;
  photo3?: ImageData;
  list4?: IconListData;
  list5?: IconListData;
  photo4?: ImageData;
  list6?: IconListData;
  list7?: IconListData;
}

export interface UseCasesData {
  eyebrow: Html;
  text?: Html;
  title: HeadingData;
  text2: Html;
  items: {
    title: HeadingData;
    text: Html;
  }[];
  title2: HeadingData;
  text3: Html;
  photo?: ImageData;
  title3: HeadingData;
  text4: Html;
  title4?: HeadingData;
  text5?: Html;
  title5?: HeadingData;
}

export interface ModelTabsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  models: ModelsData;
}
