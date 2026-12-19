// What each section holds (tiny homes). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconBoxData, IconListData, ImageData } from '@/types/cityPageWidgets';

export interface ServiceAreasData {
  photo: ImageData;
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items?: {
    title: HeadingData;
    list: IconListData;
  }[];
  items2?: {
    title: HeadingData;
    list: IconListData;
  }[];
  items3?: {
    title: HeadingData;
    list: IconListData;
  }[];
  items4?: {
    title: HeadingData;
    list: IconListData;
  }[];
  items5?: {
    title: HeadingData;
    list: IconListData;
  }[];
  items6?: {
    title?: HeadingData;
    list: IconListData;
  }[];
  items7?: {
    title: HeadingData;
    list: IconListData;
    title2: HeadingData;
    list2: IconListData;
  }[];
  title2: HeadingData;
  button: ButtonData;
}

export interface LocalBuilderData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    card: IconBoxData;
  }[];
  title2: HeadingData;
  button: ButtonData;
  photo: ImageData;
  text2: Html;
}

export interface HeroData {
  texts: {
    eyebrow: Html;
  }[];
  list: IconListData;
  button: ButtonData;
  button2: ButtonData;
  photo: ImageData;
  list2: IconListData;
  list3: IconListData;
}
