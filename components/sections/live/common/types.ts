// What each section holds (sections of several page types). Written by scripts/live-pages.py.
import type { ButtonData, CalculatorData, CounterData, HeadingData, Html, IconBoxData, IconData, IconListData, ImageData, ModelsData, ProjectGridData } from '@/types/cityPageWidgets';
import type { FloorPlansData, PostsData } from '@/types/liveBlocks';

export interface ProcessScrollData {
  html: Html;
  title: HeadingData;
  text: Html;
  text2: Html;
  items: {
    title: HeadingData;
    text: Html;
    text2: Html;
  }[];
}

export interface ProcessSliderData {
  eyebrow: Html;
  title: HeadingData;
  title2?: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
    text: Html;
    text2: Html;
  }[];
}

export interface StepCardsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
  items2: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
  items3?: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
  items4?: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
}

export interface ServicesData {
  title: HeadingData;
  photos: {
    photo: ImageData;
  }[];
  photos2: {
    photo: ImageData;
  }[];
  text: Html;
  items: {
  }[];
  counter: CounterData;
  counter2: CounterData;
  items2: {
  }[];
}

export interface AudienceScrollData {
  html: Html;
  title: HeadingData;
  text: Html;
  icon: IconData;
  title2: HeadingData;
  text2: Html;
  icon2: IconData;
  items: {
    title: HeadingData;
    text: Html;
    icon: IconData;
  }[];
}

export interface CardsAndPhotoData {
  eyebrow: Html;
  title: HeadingData;
  title2?: HeadingData;
  text: Html;
  items: {
    card: IconBoxData;
  }[];
  card?: IconBoxData;
  card2?: IconBoxData;
  title3: HeadingData;
  button: ButtonData;
  photo: ImageData;
  text2: Html;
}

export interface BenefitsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  title2: HeadingData;
  text2: Html;
  title3: HeadingData;
  text3: Html;
  photo: ImageData;
  title4: HeadingData;
  text4: Html;
  photo2?: ImageData;
  title5: HeadingData;
  text5: Html;
  items: {
    title: HeadingData;
    text: Html;
  }[];
}

export interface PhotoHeroData {
  eyebrow?: Html;
  title?: HeadingData;
  text?: Html;
  button?: ButtonData;
  photo?: ImageData;
  list?: IconListData;
  text2?: Html;
  title2?: HeadingData;
  text3?: Html;
  button2?: ButtonData;
  button3?: ButtonData;
  title3?: HeadingData;
  button4?: ButtonData;
}

export interface IconStepsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  title2: HeadingData;
  text2: Html;
  icon: IconData;
  photo?: ImageData;
  title3: HeadingData;
  text3: Html;
  icon2: IconData;
  title4: HeadingData;
  text4: Html;
  icon3: IconData;
}

export interface CenteredHeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  text2?: Html;
  list: IconListData;
  button: ButtonData;
  photo: ImageData;
  list2: IconListData;
  text3: Html;
  title2: HeadingData;
  text4: Html;
  list3: IconListData;
  list4: IconListData;
}

export interface StatsHeroData {
  eyebrow?: Html;
  text?: Html;
  title: HeadingData;
  title2?: HeadingData;
  title3?: HeadingData;
  text2: Html;
  button?: ButtonData;
  button2?: ButtonData;
  button3?: ButtonData;
  cards?: {
    card: IconBoxData;
  }[];
}

export interface BuildBannerData {
  photo: ImageData;
  title: HeadingData;
  text: Html;
  list?: IconListData;
  button: ButtonData;
  title2: HeadingData;
  text2: Html;
  list2?: IconListData;
}

export interface DifferencesData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button: ButtonData;
  text2: Html;
  icon: IconData;
}

export interface ListHeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button: ButtonData;
  button2: ButtonData;
}

export interface PhotoBannerData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button: ButtonData;
  text2?: Html;
  photo?: ImageData;
  photo2: ImageData;
}

export interface PaymentPlansData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list?: IconListData;
  list2?: IconListData;
  button: ButtonData;
}

export interface RecentProjectsData {
  eyebrow: Html;
  title: HeadingData;
  title2: HeadingData;
  text: Html;
  projects: ProjectGridData;
}

export interface OpenHouseData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list?: IconListData;
  button: ButtonData;
}

export interface FinanceBannerData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list?: IconListData;
  button: ButtonData;
}

export interface AduTypesData {
  title: HeadingData;
  items: {
    card: IconBoxData;
  }[];
}

export interface SimpleHeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  button: ButtonData;
  button2?: ButtonData;
}

export interface LatestCardsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  projects?: ProjectGridData;
  posts?: PostsData;
}

export interface PhotoPanelData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  list: IconListData;
  button?: ButtonData;
}

export interface PackageCardsData {
  title: HeadingData;
  text: Html;
  button: ButtonData;
  photo: ImageData;
  photo2: ImageData;
}

export interface FloorPlanSliderData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  plans?: FloorPlansData;
}

export interface ModelTabsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  models?: ModelsData;
}

export interface ProjectShowcaseData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  projects: ProjectGridData;
}

export interface FamilyBannerData {
  title: HeadingData;
  text: Html;
  button: ButtonData;
}

export interface MarqueeData {
  html: Html;
}

export interface ScrollStoryData {
  html: Html;
}

export interface CostCalculatorData {
  calculator: CalculatorData;
}
