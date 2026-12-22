// What each section holds (thank-you pages). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconData, IconListData, ImageData, LinkTo } from '@/types/cityPageWidgets';
import type { NoteData } from '@/types/liveBlocks';

export interface HeroData {
  icon: IconData;
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  note: NoteData;
  html: Html;
  title2: HeadingData;
  list: IconListData;
  list2: IconListData;
  list3: IconListData;
  button: ButtonData;
}

export interface CatalogData {
  items: {
    photo: ImageData;
    title: HeadingData;
    link: LinkTo;
    text: Html;
  }[];
}

export interface Hero2Data {
  photo: ImageData;
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  button: ButtonData;
  button2: ButtonData;
  button3?: ButtonData;
}

export interface ThanksData {
  title: HeadingData;
  text: Html;
}
