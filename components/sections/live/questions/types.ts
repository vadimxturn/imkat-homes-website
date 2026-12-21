// What each section holds (the questions page). Written by scripts/live-pages.py.
import type { AccordionData, ButtonData, HeadingData, Html } from '@/types/cityPageWidgets';
import type { FaqListData } from '@/types/liveBlocks';

export interface QuestionGroupsData {
  title: HeadingData;
  text: Html;
  button: ButtonData;
  button2: ButtonData;
  buttons: {
    button: ButtonData;
  }[];
  title2: HeadingData;
  questions?: FaqListData;
  questions2?: AccordionData;
  title3?: HeadingData;
  questions3?: AccordionData;
  title4?: HeadingData;
  questions4?: AccordionData;
  title5?: HeadingData;
  questions5?: AccordionData;
  title6?: HeadingData;
  questions6?: AccordionData;
}
