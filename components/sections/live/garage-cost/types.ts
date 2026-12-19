// What each section holds (what a garage conversion costs). Written by scripts/live-pages.py.
import type { ButtonData, CalculatorData, HeadingData, Html, IconBoxData, IconListData, ImageData } from '@/types/cityPageWidgets';

export interface TwoWaysData {
  eyebrow: Html;
  title: HeadingData;
  photo: ImageData;
  card: IconBoxData;
  card2: IconBoxData;
}

export interface CostFactorsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  text2: Html;
  button: ButtonData;
}

export interface CostTableData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  html: Html;
  text2: Html;
}

export interface WorthItData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  button: ButtonData;
}

export interface WaysToSaveData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  calculator: CalculatorData;
}

export interface CityPricesData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  button: ButtonData;
}
