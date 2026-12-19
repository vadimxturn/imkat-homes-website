// What each section holds (the questions page). Written by scripts/live-pages.py.
import type { AccordionData, ButtonData, HeadingData, Html } from '@/types/cityPageWidgets';

export interface QuestionGroupsData {
  title: HeadingData;
  text: Html;
  button: ButtonData;
  button2: ButtonData;
  buttons: {
    button: ButtonData;
  }[];
  title2: HeadingData;
  questions: AccordionData;
  title3: HeadingData;
  questions2: AccordionData;
  title4: HeadingData;
  questions3: AccordionData;
  title5: HeadingData;
  questions4: AccordionData;
  title6: HeadingData;
  questions5: AccordionData;
}
