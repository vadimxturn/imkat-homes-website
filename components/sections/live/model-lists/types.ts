// What each section holds (the 1, 2, 3 bedroom and duplex model lists). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconBoxData, IconListData, ImageData } from '@/types/cityPageWidgets';
import type { FeaturedProjectData, ModelFilterData } from '@/types/liveBlocks';

export interface BedroomComparisonData {
  html: Html;
  title: HeadingData;
  photo: ImageData;
  html2: Html;
  title2: HeadingData;
  text: Html;
  text2?: Html;
  text3?: Html;
  text4: Html;
  text5: Html;
  photo2: ImageData;
  html3: Html;
  title3: HeadingData;
  text6: Html;
  items: {
    eyebrow: Html;
    text: Html;
  }[];
  photo3: ImageData;
  html4: Html;
  title4: HeadingData;
  text7: Html;
  text8?: Html;
  photo4: ImageData;
  text9: Html;
}

export interface HeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  button: ButtonData;
  button2: ButtonData;
  photo?: ImageData;
  list?: IconListData;
  photo2?: ImageData;
  list2?: IconListData;
  photo3?: ImageData;
  list3?: IconListData;
  photo4?: ImageData;
  list4?: IconListData;
  text2?: Html;
  title2?: HeadingData;
  text3?: Html;
  button3?: ButtonData;
  button4?: ButtonData;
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
  photo2: ImageData;
  title5: HeadingData;
  text5: Html;
  items: {
    title: HeadingData;
    text: Html;
  }[];
}

export interface IncludedListData {
  html: Html;
  title: HeadingData;
  text: Html;
  items: {
    photo: ImageData;
    title: HeadingData;
    text: Html;
  }[];
}

export interface PlanChooserData {
  html: Html;
  title: HeadingData;
  text: Html;
  items: {
    photo: ImageData;
    eyebrow: Html;
    text: Html;
    text2: Html;
  }[];
  text2: Html;
  text3: Html;
}

export interface PricingData {
  html: Html;
  title: HeadingData;
  text: Html;
  text2: Html;
  text3: Html;
  text4: Html;
  items: {
    photo: ImageData;
    eyebrow: Html;
  }[];
  photo: ImageData;
  text5: Html;
}

export interface TwoBathPlansData {
  html: Html;
  title: HeadingData;
  text: Html;
  items: {
    photo: ImageData;
    eyebrow: Html;
  }[];
  text2: Html;
  photo: ImageData;
  photo2: ImageData;
  text3: Html;
}

export interface IncludedCardsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    card: IconBoxData;
  }[];
  photo: ImageData;
  text2: Html;
}

export interface ConsultationData {
  html: Html;
  title: HeadingData;
  text: Html;
  items: {
    photo: ImageData;
    eyebrow: Html;
  }[];
  text2: Html;
  button: ButtonData;
  photo: ImageData;
}

export interface OverviewData {
  html: Html;
  title: HeadingData;
  text: Html;
  photo: ImageData;
  text2: Html;
  text3: Html;
  text4: Html;
  photo2: ImageData;
  photo3: ImageData;
  photo4: ImageData;
}

export interface OneBathPlansData {
  photo: ImageData;
  html: Html;
  title: HeadingData;
  texts: {
    eyebrow: Html;
  }[];
  items: {
    photo: ImageData;
    eyebrow: Html;
  }[];
}

export interface CategoryModelsData {
  eyebrow: Html;
  title: HeadingData;
  title2?: HeadingData;
  text: Html;
  models: ModelFilterData;
}

export interface FeaturedHomeData {
  featured: FeaturedProjectData;
}
