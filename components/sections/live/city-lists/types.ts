// What each section holds (the city lists of the offices). Written by scripts/live-pages.py.
import type { ButtonData, CityDirectoryData, HeadingData, Html, ImageData } from '@/types/cityPageWidgets';

export interface ReasonsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
}

export interface OneTeamData {
  items: {
    photo: ImageData;
    photo2: ImageData;
    title: HeadingData;
    text: Html;
  }[];
}

export interface CityCardsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
    text: Html;
  }[];
}

export interface EstimateBannerData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  button: ButtonData;
}

export interface FindCityData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  cities: CityDirectoryData;
}
