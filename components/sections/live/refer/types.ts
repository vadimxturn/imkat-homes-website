// What each section holds (refer a client). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconData, IconListData, ImageData } from '@/types/cityPageWidgets';

export interface IconStepsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  title2: HeadingData;
  text2: Html;
  icon: IconData;
  photo: ImageData;
  title3: HeadingData;
  text3: Html;
  icon2: IconData;
  title4: HeadingData;
  text4: Html;
  icon3: IconData;
}

export interface WhyPartnerData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  title2: HeadingData;
  text2: Html;
  title3: HeadingData;
  text3: Html;
  title4: HeadingData;
  text4: Html;
  title5: HeadingData;
  text5: Html;
  photo: ImageData;
}

export interface ClosingBannerData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button: ButtonData;
  photo: ImageData;
}
