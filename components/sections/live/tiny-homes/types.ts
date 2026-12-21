// What each section holds (tiny homes). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconBoxData, ImageData } from '@/types/cityPageWidgets';

export interface LocalBuilderCaliforniaData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    card: IconBoxData;
  }[];
  title2: HeadingData;
  button: ButtonData;
  photo: ImageData;
  text2: Html;
}
