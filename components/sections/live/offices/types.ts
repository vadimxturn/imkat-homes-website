// What each section holds (the offices page). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconBoxData, MapData } from '@/types/cityPageWidgets';

export interface BayAreaData {
  map: MapData;
  eyebrow: Html;
  card: IconBoxData;
  button: ButtonData;
  text: Html;
  title: HeadingData;
  text2: Html;
  card2: IconBoxData;
  card3: IconBoxData;
}

export interface SacramentoData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  card: IconBoxData;
  card2: IconBoxData;
  map: MapData;
  text2: Html;
  card3: IconBoxData;
  button: ButtonData;
}

export interface RenoData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  card: IconBoxData;
  card2: IconBoxData;
  map: MapData;
  text2: Html;
  card3: IconBoxData;
  button: ButtonData;
}
