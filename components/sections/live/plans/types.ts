// What each section holds (pre-approved and pre-planned ADUs). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconData, IconListData, ImageData } from '@/types/cityPageWidgets';

export interface HeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  title2?: HeadingData;
  title3?: HeadingData;
  button?: ButtonData;
  text2: Html;
  button2: ButtonData;
  title4?: HeadingData;
  text3?: Html;
  button3?: ButtonData;
  items?: {
    title: HeadingData;
    button: ButtonData;
    text: Html;
    button2: ButtonData;
  }[];
}

export interface FromPlanToBuildData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
  photo: ImageData;
  title2: HeadingData;
  text2: Html;
  photo2: ImageData;
  title3: HeadingData;
  text3: Html;
  items2: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
}

export interface BeforeYouBuildData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
    text: Html;
  }[];
}

export interface WhatTheyAreData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    icon: IconData;
    title: HeadingData;
    text: Html;
  }[];
}

export interface ListHeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button: ButtonData;
  button2: ButtonData;
}
