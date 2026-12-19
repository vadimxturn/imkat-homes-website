// What each section holds (the custom ADU page). Written by scripts/live-pages.py.
import type { HeadingData, Html, ImageData } from '@/types/cityPageWidgets';
import type { ModelFilterData } from '@/types/liveBlocks';

export interface FourStepsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    photo: ImageData;
    photo2: ImageData;
    title: HeadingData;
    text: Html;
  }[];
  items2: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
}

export interface ChooseModelData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  models: ModelFilterData;
}
