// What each section holds (thank-you pages). Written by scripts/live-pages.py.
import type { HeadingData, Html, ImageData, LinkTo } from '@/types/cityPageWidgets';

export interface CatalogData {
  items: {
    photo: ImageData;
    title: HeadingData;
    link: LinkTo;
    text: Html;
  }[];
}

export interface ThanksData {
  title: HeadingData;
  text: Html;
}
