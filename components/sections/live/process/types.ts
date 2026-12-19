// What each section holds (the ADU process page). Written by scripts/live-pages.py.
import type { HeadingData, Html, ImageData } from '@/types/cityPageWidgets';
import type { PostsData } from '@/types/liveBlocks';

export interface JourneyData {
  title: HeadingData;
  text: Html;
  title2: HeadingData;
  text2: Html;
  items: {
    title: HeadingData;
    text: Html;
    text2: Html;
  }[];
}

export interface FirstStepsData {
  items: {
    title: HeadingData;
    text: Html;
    text2: Html;
  }[];
  eyebrow: Html;
  title: HeadingData;
  text: Html;
}

export interface LastStepsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  items: {
    title: HeadingData;
    text: Html;
    text2: Html;
  }[];
}

export interface HeartData {
  photo: ImageData;
  title: HeadingData;
  text: Html;
}

export interface DidYouKnowData {
  photo: ImageData;
  title: HeadingData;
  text: Html;
  text2: Html;
}

export interface AduKindsData {
  photo: ImageData;
  title: HeadingData;
  text: Html;
}

export interface LatestCardsData {
  eyebrow: Html;
  title: HeadingData;
  text: Html;
  posts: PostsData;
}
