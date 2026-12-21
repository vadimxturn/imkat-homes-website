// What each section holds (the Bay Area builder page and the old city lists). Written by scripts/live-pages.py.
import type { ButtonData, HeadingData, Html, IconBoxData, IconData, IconListData, ImageData, ReviewsData } from '@/types/cityPageWidgets';
import type { ArticleData, CityRegionData, NoteData, OfficeCitiesData, PostInfoData, PostsData } from '@/types/liveBlocks';

export interface WhyBuildImkatData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
  }[];
  items2: {
    title: HeadingData;
    icon: IconData;
    icon2: IconData;
  }[];
  photo: ImageData;
  items3: {
    list: IconListData;
  }[];
  title2: HeadingData;
  button: ButtonData;
  photo2: ImageData;
  text2: Html;
}

export interface BuildBayAreaData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  title2: HeadingData;
  text2: Html;
  title3: HeadingData;
  text3: Html;
  photo: ImageData;
  photo2: ImageData;
  title4: HeadingData;
  text4: Html;
  items: {
    title: HeadingData;
    text: Html;
  }[];
  title5: HeadingData;
  text5: Html;
  title6: HeadingData;
  text6: Html;
  items2: {
    title: HeadingData;
    text: Html;
  }[];
}

export interface BayAreaRegulationsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    card: IconBoxData;
  }[];
}

export interface HeroData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  button: ButtonData;
  button2: ButtonData;
  title2: HeadingData;
  button3: ButtonData;
}

export interface CitiesServeBayData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  cities: CityRegionData;
  text2: Html;
}

export interface PostHeaderData {
  note: NoteData;
  info: PostInfoData;
  title: HeadingData;
  photo: ImageData;
}

export interface MoreArticlesGuideData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  posts: PostsData;
}

export interface BayAreaClientsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  reviews: ReviewsData;
}

export interface ServingEntireBayData {
  title: HeadingData;
  text: Html;
  html: Html;
}

export interface PostArticleData {
  article: ArticleData;
}

export interface RenoCitiesData {
  cities: OfficeCitiesData;
}
