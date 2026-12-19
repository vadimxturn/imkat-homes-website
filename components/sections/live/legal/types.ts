// What each section holds (privacy policy and terms). Written by scripts/live-pages.py.
import type { HeadingData, Html } from '@/types/cityPageWidgets';

export interface LegalTextData {
  title: HeadingData;
  texts?: {
    eyebrow: Html;
  }[];
  title2: HeadingData;
  text: Html;
  text2: Html;
  title3: HeadingData;
  text3: Html;
  title4: HeadingData;
  text4: Html;
  title5?: HeadingData;
  text5?: Html;
  title6: HeadingData;
  text6: Html;
  title7: HeadingData;
  text7: Html;
  title8: HeadingData;
  text8: Html;
  items: {
    title: HeadingData;
    text: Html;
  }[];
  title9?: HeadingData;
  text9?: Html;
  text10?: Html;
  items2?: {
    title: HeadingData;
    text: Html;
  }[];
}

export interface HeroData {
  title: HeadingData;
}

export interface SolarTermsData {
  eyebrow: Html;
}

export interface SolarHeroData {
  title: HeadingData;
}
