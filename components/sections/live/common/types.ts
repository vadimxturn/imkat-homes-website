// What each section holds (sections of several page types). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconBoxData, IconListData, ImageData, ProjectGridData } from '@/types/cityPageWidgets';

export interface CardsAndPhotoData {
  eyebrow: Html;
  title: HeadingData;
  title2?: HeadingData;
  text: Html;
  items: {
    card: IconBoxData;
  }[];
  card?: IconBoxData;
  card2?: IconBoxData;
  title3?: HeadingData;
  button?: ButtonData;
  photo: ImageData;
  text2: Html;
}

export interface PhotoHeroData {
  eyebrow?: Html;
  title?: HeadingData;
  text?: Html;
  button?: ButtonData;
  photo?: ImageData;
  list?: IconListData;
  text2?: Html;
  title2?: HeadingData;
  text3?: Html;
  button2?: ButtonData;
  button3?: ButtonData;
  title3?: HeadingData;
  button4?: ButtonData;
}

export interface CenteredHeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  text2?: Html;
  list: IconListData;
  button: ButtonData;
  photo: ImageData;
  list2: IconListData;
  title2: HeadingData;
  text3: Html;
  list3: IconListData;
}

export interface BuildBannerData {
  photo: ImageData;
  title: HeadingData;
  text: Html;
  list?: IconListData;
  button: ButtonData;
  title2: HeadingData;
  text2: Html;
  list2?: IconListData;
}

export interface StatsHeroData {
  eyebrow?: Html;
  text?: Html;
  title: HeadingData;
  title2?: HeadingData;
  title3?: HeadingData;
  text2: Html;
  button?: ButtonData;
  button2?: ButtonData;
  button3?: ButtonData;
}

export interface RecentProjectsData {
  eyebrow: Html;
  title: HeadingData;
  title2: HeadingData;
  text: Html;
  projects: ProjectGridData;
}

export interface SimpleHeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  button: ButtonData;
  button2?: ButtonData;
}

export interface PaymentPlansData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list?: IconListData;
  button: ButtonData;
}

export interface PhotoPanelData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button?: ButtonData;
}

export interface LatestProjectsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  projects?: ProjectGridData;
}

export interface MarqueeData {
  html: Html;
}
