// What each section holds (ADUs for investors). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconData, IconListData, ImageData } from '@/types/cityPageWidgets';

export interface ComparisonData {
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

export interface IncomeProjectsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
    icon: IconData;
    title2: HeadingData;
    text: Html;
    icon2: IconData;
    title3: HeadingData;
    text2: Html;
    icon3: IconData;
    title4: HeadingData;
    text3: Html;
    icon4: IconData;
    title5: HeadingData;
    text4: Html;
    icon5: IconData;
    title6: HeadingData;
    text5: Html;
  }[];
}

export interface WhoInvestsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
    text: Html;
    icon: IconData;
  }[];
  items2: {
    title: HeadingData;
    text: Html;
    icon: IconData;
  }[];
}

export interface ReturnsData {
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

export interface HeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button: ButtonData;
  photo: ImageData;
  list2: IconListData;
  list3: IconListData;
  list4?: IconListData;
  list5?: IconListData;
}
