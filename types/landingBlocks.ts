// What the blocks shared by the 14 city ad landing pages hold (content/landing/shared-blocks.json)
import type { ButtonData, CalculatorData, HeadingData, Html, IconData, ImageData, ModelsData, ProjectGridData, ReviewsData } from '@/types/cityPageWidgets';
import type { DividerData, SpacerData } from '@/types/liveBlocks';

/** The proof row under the hero: rating, badges, licence */
export interface ProofData {
  title: HeadingData;
  spacer: SpacerData;
  text: Html;
  divider: DividerData;
  photo: ImageData;
  photo2: ImageData;
  title2: HeadingData;
  text2: Html;
  title3: HeadingData;
  text3: Html;
}

/** The cost calculator */
export interface CalculatorBlockData {
  calculator: CalculatorData;
}

/** The family behind IMKAT */
export interface FamilyData {
  title: HeadingData;
  title2: HeadingData;
  title3: HeadingData;
  text: Html;
  text2: Html;
  items: {
    icon: IconData;
    title: HeadingData;
    text: Html;
    icon2: IconData;
    title2: HeadingData;
    text2: Html;
  }[];
  button: ButtonData;
}

/** Four reasons to build an ADU */
export interface ReasonsData {
  title: HeadingData;
  title2: HeadingData;
  title3: HeadingData;
  text: Html;
  text2: Html;
  items: {
    photo: ImageData;
    title: HeadingData;
    spacer: SpacerData;
    title2: HeadingData;
    text: Html;
  }[];
  text3: Html;
  button: ButtonData;
}

/** The most-loved models */
export interface ModelsBlockData {
  /** The label as a gold pill, on the cities whose page has it so ("layout.pills") */
  pill?: Html;
  title: HeadingData;
  title2: HeadingData;
  title3: HeadingData;
  text: Html;
  models: ModelsData;
  button: ButtonData;
  html: Html;
}

/** What IMKAT does itself, step by step */
export interface WhyImkatData {
  title: HeadingData;
  title2: HeadingData;
  text: Html;
  items: {
    spacer: SpacerData;
    title: HeadingData;
    text: Html;
    text2: Html;
    title2: HeadingData;
  }[];
  button: ButtonData;
  photo: ImageData;
  photo2: ImageData;
  spacer: SpacerData;
  title3: HeadingData;
  text2: Html;
}

/** Finished projects */
export interface ProjectsData {
  /** The label as a gold pill, on the cities whose page has it so ("layout.pills") */
  pill?: Html;
  title: HeadingData;
  title2: HeadingData;
  title3: HeadingData;
  text: Html;
  projects: ProjectGridData;
  html: Html;
}

/** The four steps from first call to keys */
export interface ProcessData {
  title: HeadingData;
  title2: HeadingData;
  text: Html;
  photo: ImageData;
  button: ButtonData;
  items: {
    title: HeadingData;
    title2: HeadingData;
    title3: HeadingData;
    text: Html;
    text2: Html;
  }[];
  html: Html;
}

/** Financing through lenders */
export interface FinancingData {
  title: HeadingData;
  title2: HeadingData;
  title3: HeadingData;
  text: Html;
  text2: Html;
  items: {
    spacer: SpacerData;
    title: HeadingData;
    title2: HeadingData;
  }[];
  button: ButtonData;
  text3: Html;
  text4: Html;
}

/** The Google reviews */
export interface ReviewsBlockData {
  /** The label as a gold pill, on the cities whose page has it so ("layout.pills") */
  pill?: Html;
  title: HeadingData;
  text: Html;
  title2: HeadingData;
  title3: HeadingData;
  text2: Html;
  reviews: ReviewsData;
}

/** The closing call for a free estimate */
export interface EstimateData {
  title: HeadingData;
  title2: HeadingData;
  text: Html;
  text2: Html;
  button: ButtonData;
  spacer: SpacerData;
  title3: HeadingData;
  divider: DividerData;
  title4: HeadingData;
  title5: HeadingData;
}

/** The common questions, in Elementor's older accordion */
export interface QuestionsData {
  title: HeadingData;
  title2: HeadingData;
  title3: HeadingData;
  text: Html;
  questions: { question: string; answer: Html }[];
}

export interface LandingBlocks {
  proof: ProofData;
  calculator: CalculatorBlockData;
  family: FamilyData;
  reasons: ReasonsData;
  models: ModelsBlockData;
  whyImkat: WhyImkatData;
  projects: ProjectsData;
  process: ProcessData;
  financing: FinancingData;
  reviews: ReviewsBlockData;
  faq: QuestionsData;
  estimate: EstimateData;
  /** The page's own scripts, after the last block */
  scripts: string[];
}
