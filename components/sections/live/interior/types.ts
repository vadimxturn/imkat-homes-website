// What each section holds (interior packages). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconListData, ImageData } from '@/types/cityPageWidgets';
import type { PackagesData } from '@/types/liveBlocks';

export interface HeroData {
  texts: {
    eyebrow: Html;
  }[];
  button: ButtonData;
  button2: ButtonData;
  photo: ImageData;
  list: IconListData;
  texts2: {
    eyebrow: Html;
  }[];
  list2: IconListData;
}

export interface PackageListData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  packages: PackagesData;
}
