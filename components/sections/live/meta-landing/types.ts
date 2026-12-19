// What each section holds (the Meta ads landing page). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconListData } from '@/types/cityPageWidgets';

export interface LandingHeroData {
  list: IconListData;
  title: HeadingData;
  text: Html;
  button: ButtonData;
  list2: IconListData;
  html: Html;
}

export interface AboutImkatData {
  title: HeadingData;
  text: Html;
}
