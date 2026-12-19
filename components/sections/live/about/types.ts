// What each section holds (about us). Written by scripts/live-pages.py.
import type { ButtonData, CounterData, HeadingData, Html, IconData, IconListData, ImageData } from '@/types/cityPageWidgets';

export interface MissionData {
  title: HeadingData;
  title2: HeadingData;
  title3: HeadingData;
  title4: HeadingData;
  titles: {
    title: HeadingData;
  }[];
  items: {
    photo: ImageData;
    title: HeadingData;
    title2: HeadingData;
  }[];
  photos: {
    photo: ImageData;
  }[];
  title5: HeadingData;
  title6: HeadingData;
  html: Html;
  titles2: {
    title: HeadingData;
  }[];
  title7: HeadingData;
  title8: HeadingData;
  title9: HeadingData;
  title10: HeadingData;
  items2: {
    title: HeadingData;
  }[];
  title11: HeadingData;
  title12: HeadingData;
  items3: {
    title: HeadingData;
    title2: HeadingData;
  }[];
  title13: HeadingData;
  title14: HeadingData;
  html2: Html;
}

export interface PeopleData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    photo: ImageData;
    eyebrow: Html;
    text: Html;
  }[];
  items2: {
    photo: ImageData;
    eyebrow: Html;
    text: Html;
  }[];
  items3: {
    photo: ImageData;
    eyebrow: Html;
    text: Html;
  }[];
}

export interface NumbersData {
  title: HeadingData;
  text: Html;
  text2: Html;
  title2: HeadingData;
  title3: HeadingData;
  text3: Html;
  icon: IconData;
  title4: HeadingData;
  text4: Html;
  text5: Html;
  items: {
    icon: IconData;
    title: HeadingData;
    text: Html;
  }[];
  html: Html;
  button: ButtonData;
}

export interface StoryHeroData {
  title: HeadingData;
  text: Html;
  text2: Html;
  title2: HeadingData;
  text3: Html;
  text4: Html;
  title3: HeadingData;
  title4: HeadingData;
  text5: Html;
  text6: Html;
  photo: ImageData;
  list: IconListData;
  text7: Html;
  icon: IconData;
  counters: {
    counter: CounterData;
  }[];
}

export interface CommunityData {
  eyebrow: Html;
  text: Html;
  icon: IconData;
  counter: CounterData;
  text2: Html;
  title: HeadingData;
  text3: Html;
  button: ButtonData;
}

export interface DifferencesData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button: ButtonData;
  text2: Html;
  icon: IconData;
}

export interface MilestonesData {
  title: HeadingData;
  text: Html;
}

export interface PhotoSliderData {
  photo: ImageData;
  html: Html;
}

export interface HeroData {
  title: HeadingData;
  text: Html;
}

export interface ScrollStoryData {
  html: Html;
}
