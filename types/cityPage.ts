// The live city layouts (Elementor templates of https://imkatconstruction.com) and what a page on each holds.
// The widget kinds are in types/cityPageWidgets.ts; lib/data/cityPages.ts reads and checks the data.
import type { PagePath } from '@/types/content';
import type {
  AccordionData,
  ButtonData,
  CalculatorData,
  CityDirectoryData,
  CityProjectsData,
  CounterData,
  HeadingData,
  Html,
  IconBoxData,
  IconData,
  IconListData,
  ImageData,
  ModelsData,
  ProjectGridData,
  ReviewsData,
} from '@/types/cityPageWidgets';

/** 29170: the newer city page; 7699: the older city page; 29183: the city lists /cities/ and /reno/cities/ */
export type CityPageLayout = '29170' | '7699' | '29183';

interface CityPageBase {
  path: PagePath;
  /** The name of the copied page in content/wp/html/ */
  id: string;
  /** The Elementor root: "single-post" with the post's classes, or "archive" for a list */
  root: { type: 'single-post' | 'archive'; post: string };
  /** The live page the content was copied from */
  copiedFrom: string;
  /** Widgets whose classes on this page differ from the components' (e.g. hidden here only), by data-id:
   *  the whole class attribute */
  classes?: Record<string, string>;
}

export type CityPage = CityPageBase &
  ({ layout: '29170'; sections: CityPageSections29170 } | { layout: '7699'; sections: CityPageSections7699 } | { layout: '29183'; sections: CityPageSections29183 });

/** The sections of the live city layout 29170, in page order, and the content of each widget */
export interface CityPageSections29170 {
  hero: {
    text1: Html;
    title: HeadingData;
    text2: Html;
    list1: IconListData;
    button1: ButtonData;
    photo1: ImageData;
    list2: IconListData;
    list3: IconListData;
    button2: ButtonData;
    list4: IconListData;
  };
  trusted: {
    heading1: HeadingData;
    text1: Html;
    photo1: ImageData;
    photo2: ImageData;
    photo3: ImageData;
    photo4: ImageData;
    counter1: CounterData;
    counter2: CounterData;
  };
  regulations: {
    photo1: ImageData;
    heading1: HeadingData;
    text1: Html;
  };
  types: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    heading2: HeadingData;
    text3: Html;
    heading3: HeadingData;
    text4: Html;
    heading4: HeadingData;
    text5: Html;
  };
  cost: {
    heading1: HeadingData;
    text1: Html;
    button1: ButtonData;
  };
  projects: {
    projects: CityProjectsData;
  };
  process: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    photo1: ImageData;
  };
  reasons: {
    text1: Html;
    heading1: HeadingData;
    photo1: ImageData;
    photo2: ImageData;
    photo3: ImageData;
    text2: Html;
    photo4: ImageData;
    heading2: HeadingData;
    text3: Html;
    photo5: ImageData;
    heading3: HeadingData;
    text4: Html;
    photo6: ImageData;
    heading4: HeadingData;
    text5: Html;
    photo7: ImageData;
    heading5: HeadingData;
    text6: Html;
  };
  estimate: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    button1: ButtonData;
  };
}

/** The sections of the live city layout 7699, in page order, and the content of each widget */
export interface CityPageSections7699 {
  hero: {
    text1: Html;
    title: HeadingData;
    text2?: Html;
    text3: Html;
    list1: IconListData;
    button1: ButtonData;
    photo1: ImageData;
    list2: IconListData;
    button2: ButtonData;
    list3: IconListData;
  };
  trusted: {
    heading1: HeadingData;
    heading2: HeadingData;
    text1: Html;
    box1: IconBoxData;
    box2: IconBoxData;
    box3: IconBoxData;
  };
  stats: {
    heading1: HeadingData;
    photo1: ImageData;
    photo2: ImageData;
    photo3: ImageData;
    photo4: ImageData;
    counter1: CounterData;
    counter2: CounterData;
  };
  models: {
    heading1: HeadingData;
    heading2: HeadingData;
    text1: Html;
    models: ModelsData;
  };
  calculator: {
    calculator: CalculatorData;
  };
  slideshow: {
    html1: Html;
  };
  reasons: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    heading2: HeadingData;
    text3: Html;
    heading3: HeadingData;
    text4: Html;
    photo1: ImageData;
    photo2: ImageData;
    heading4: HeadingData;
    text5: Html;
    heading5: HeadingData;
    text6: Html;
    heading6: HeadingData;
    text7: Html;
    heading7: HeadingData;
    text8: Html;
    heading8: HeadingData;
    text9: Html;
    heading9: HeadingData;
    text10: Html;
  };
  types: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    photo1: ImageData;
    box1: IconBoxData;
    box2: IconBoxData;
    box3: IconBoxData;
  };
  walkthrough: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    button1: ButtonData;
  };
  regulations: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    box1: IconBoxData;
    box2: IconBoxData;
    box3: IconBoxData;
    box4: IconBoxData;
    box5: IconBoxData;
    box6: IconBoxData;
  };
  projects: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    projects: ProjectGridData;
  };
  process: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    photo1: ImageData;
    heading2: HeadingData;
    text3: Html;
    photo2: ImageData;
    heading3: HeadingData;
    text4: Html;
    photo3: ImageData;
    heading4: HeadingData;
    text5: Html;
    photo4: ImageData;
    heading5: HeadingData;
    text6: Html;
    heading6: HeadingData;
    heading7: HeadingData;
  };
  compare: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    heading2: HeadingData;
    heading3: HeadingData;
    heading4: HeadingData;
    heading5: HeadingData;
    heading6: HeadingData;
    heading7: HeadingData;
    heading8: HeadingData;
    icon1: IconData;
    heading9: HeadingData;
    icon2: IconData;
    photo1: ImageData;
    list1: IconListData;
    list2: IconListData;
    list3: IconListData;
    list4: IconListData;
    list5: IconListData;
    heading10: HeadingData;
    button1: ButtonData;
    photo2: ImageData;
    text3: Html;
  };
  marquee: {
    html1: Html;
  };
  financing: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    list1: IconListData;
    button1: ButtonData;
  };
  reviews: {
    html1: Html;
  };
  dream: {
    photo1: ImageData;
    heading1: HeadingData;
    text1: Html;
    list1: IconListData;
    button1: ButtonData;
    heading2: HeadingData;
  };
  faq: {
    heading1: HeadingData;
    text1: Html;
    text2: Html;
    button1: ButtonData;
    questions: AccordionData;
  };
}

/** The sections of the live city layout 29183, in page order, and the content of each widget */
export interface CityPageSections29183 {
  hero: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    text3: Html;
    list1: IconListData;
    button1: ButtonData;
    photo1: ImageData;
    list2: IconListData;
    heading2: HeadingData;
    list3: IconListData;
  };
  coverage: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    heading2: HeadingData;
    text3: Html;
    heading3: HeadingData;
    text4: Html;
  };
  directory: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    cities: CityDirectoryData;
  };
  why: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    photo1: ImageData;
    heading2: HeadingData;
    text3: Html;
    photo2: ImageData;
    heading3: HeadingData;
    text4: Html;
    photo3: ImageData;
    heading4: HeadingData;
    text5: Html;
    photo4: ImageData;
    heading5: HeadingData;
    text6: Html;
  };
  oneTeam: {
    photo1: ImageData;
    photo2: ImageData;
    heading1: HeadingData;
    text1: Html;
    photo3: ImageData;
    photo4: ImageData;
    heading2: HeadingData;
    text2: Html;
  };
  estimate: {
    text1: Html;
    heading1: HeadingData;
    text2: Html;
    button1: ButtonData;
  };
}
