// Page templates built from sections (content/templates/*.json). A page type lists its sections in order, per site;
// each section has its own settings and text. The CMS edits the same shape later (Payload "blocks").
import type { FaqName } from '@/lib/data/faq';
import type { SizedPhoto } from './photo';

export interface Link {
  label: string;
  /** A page address as on the main site ("/adu-models/"), an anchor ("#city-projects") or "{quote}" (estimate popup) */
  href: string;
}

export interface ImageRef {
  src: string;
  alt: string;
}

/** Text in a template may hold {tokens}; see `fillTokens` in lib/templates/tokens.ts. */
export type TemplateText = string;

export interface HeroSection {
  type: 'hero';
  eyebrow: TemplateText;
  primary: Link;
  secondary: Link;
  chip: TemplateText;
}

export interface TeamSection {
  type: 'team';
  photo: ImageRef;
  caption: TemplateText;
  eyebrow: TemplateText;
  primary: Link;
  secondary: Link;
}

export interface OptionLinkRule {
  /** Regular expression tested against the option title, case-insensitive. No match: the rule applies to every option. */
  match?: string;
  href: string;
  label: string;
}

export interface OptionsSection {
  type: 'options';
  eyebrow: TemplateText;
  /** First rule that matches an option decides its link */
  links: OptionLinkRule[];
}

export interface ModelsSection {
  type: 'models';
  eyebrow: TemplateText;
  title: TemplateText;
  text: TemplateText;
  link: Link;
}

export interface CostSection {
  type: 'cost';
  eyebrow: TemplateText;
  /** Start the calculator on the page's county */
  selectCounty?: boolean;
  /** Counties listed first in the calculator */
  firstCounties?: string[];
}

export interface RulesSection {
  type: 'rules';
  eyebrow: TemplateText;
  image: ImageRef;
  /** Shown under the rules text when the page's rules heading is about rules (not every heading is) */
  checklist?: { title: string; text: string }[];
}

export interface LocalRulesSection {
  type: 'localRules';
  eyebrow: TemplateText;
  title: TemplateText;
  text: TemplateText;
  help: { title: string; text: string; link: Link };
  topics: { key: string; title: string }[];
}

export interface ProcessSection {
  type: 'process';
  eyebrow: TemplateText;
  steps: { image: string; title: string; text: string }[];
}

export interface ProjectsSection {
  type: 'projects';
  eyebrow: TemplateText;
  title: TemplateText;
  link: Link;
}

export interface ReasonsSection {
  type: 'reasons';
  eyebrow: TemplateText;
  images: string[];
  button: Link;
}

export interface ReviewsSection {
  type: 'reviews';
}

export interface FaqSection {
  type: 'faq';
}

export interface NearbySection {
  type: 'nearby';
  eyebrow: TemplateText;
  title: TemplateText;
  text: TemplateText;
  all: Link;
  mapTitle: TemplateText;
}

export interface CtaSection {
  type: 'cta';
  eyebrow: TemplateText;
  primary: Link;
}

export type CitySection =
  | HeroSection
  | TeamSection
  | OptionsSection
  | ModelsSection
  | CostSection
  | RulesSection
  | LocalRulesSection
  | ProcessSection
  | ProjectsSection
  | ReasonsSection
  | ReviewsSection
  | FaqSection
  | NearbySection
  | CtaSection;

export type CitySectionType = CitySection['type'];

export interface PageTemplate<S> {
  sections: S[];
}

// ---- blog posts (content/templates/post-page.json)

export interface PostHeaderSection {
  type: 'postHeader';
}

export interface ArticleSection {
  type: 'article';
}

export interface RelatedPostsSection {
  type: 'relatedPosts';
  eyebrow: TemplateText;
  title: TemplateText;
  text: TemplateText;
}

export interface GuideLinksSection {
  type: 'guideLinks';
  title: TemplateText;
  links: Link[];
}

export interface SharedSection {
  /** A block every post of the site shows as captured: the reviews wall or the common questions */
  type: 'sharedReviews' | 'sharedFaq';
}

/** The "Let's Build Your Dream ADU Together" box (posts, projects): drawn twice, wide and phone layouts */
export interface BuildCtaFields {
  title: TemplateText;
  /** The same message twice: the wide layout and the phone layout were written separately */
  text: TemplateText;
  phoneText: TemplateText;
  /** The wide layout's text sits in a paragraph, as the phone layout's always does (spacing differs per site) */
  wideParagraph?: boolean;
  points: TemplateText[];
  button: Link;
}

export interface PostCtaSection extends BuildCtaFields {
  type: 'postCta';
}

/** The head of a questions section: eyebrow, title, intro and the "ask us" box */
export interface FaqHead {
  eyebrow: TemplateText;
  title: TemplateText;
  text: TemplateText;
  help: { title: string; text: string; link: Link };
}

export interface PostFaqSection extends FaqHead {
  type: 'postFaq';
}

export type PostSection = PostHeaderSection | ArticleSection | RelatedPostsSection | GuideLinksSection | SharedSection | PostCtaSection | PostFaqSection;
export type PostSectionType = PostSection['type'];

// ---- project pages (content/templates/project-page.json)

export interface ProjectHeaderSection {
  type: 'projectHeader';
  /** Breadcrumb: home, then the projects list */
  list: Link;
}

export interface ProjectPhotosSection {
  type: 'projectPhotos';
  /** "VIEW ALL {count} PHOTOS" */
  countLabel: TemplateText;
}

export interface ProjectOverviewSection {
  type: 'projectOverview';
  eyebrow: TemplateText;
  overviewTitle: TemplateText;
  /** Heading of the plan card ("ADU model behind this build") */
  planLabel: TemplateText;
  detailsTitle: TemplateText;
  /** Label of each fact, in the page's order */
  factLabels: Record<'location' | 'area' | 'bedrooms' | 'year' | 'style' | 'bathrooms', string>;
  box: { title: TemplateText; text: TemplateText; primary: Link; secondary: Link; tour: TemplateText };
}

export interface ProjectHighlightsSection {
  type: 'projectHighlights';
  eyebrow: TemplateText;
}

export interface ProjectReviewsSection {
  type: 'projectReviews';
}

export interface ProjectCtaSection extends BuildCtaFields {
  type: 'projectCta';
}

export interface RelatedProjectsSection {
  type: 'relatedProjects';
  /** Words of the cards: "2 Bedrooms", "1 Bathroom", the phone card's arrow */
  cardLabels: { bedroom: TemplateText; bedrooms: TemplateText; bathroom: TemplateText; bathrooms: TemplateText; view: TemplateText };
  eyebrow: TemplateText;
  title: TemplateText;
  text: TemplateText;
}

/** The client's design (main site): "A home like this on your lot": cost of a new one this size, the closest plan, fees, local rules */
export interface BuildLikeSection {
  type: 'buildLike';
  eyebrow: TemplateText;
  title: TemplateText;
  quote: Link;
  /** Second button when no plan is close: the plans list */
  plans: Link;
  /** "See {plan}" */
  planLink: TemplateText;
  note: TemplateText;
}

export interface ProjectFaqSection {
  type: 'projectFaq';
  /** The set of questions (content/faq/) */
  questions: FaqName;
  /** Reno pages not copied again from live: the head in the site's own questions design */
  head?: FaqHead;
  /** The client's design (main site): the project's own questions first, under this head, then the common ones */
  own?: FaqHead;
}

export type ProjectSection =
  | ProjectHeaderSection
  | ProjectPhotosSection
  | ProjectOverviewSection
  | ProjectHighlightsSection
  | BuildLikeSection
  | ProjectReviewsSection
  | ProjectCtaSection
  | RelatedProjectsSection
  | ProjectFaqSection;
export type ProjectSectionType = ProjectSection['type'];

// ---- model pages (content/templates/model-page.json)

/** Photo, name, size and rooms, "Build This Model" and the consultation popup; drawn once for wide screens, once for phones */
export interface ModelHeroSection {
  type: 'modelHero';
  build: TemplateText;
  consult: Link;
}

export interface ModelOverviewSection {
  type: 'modelOverview';
  title: TemplateText;
  featuresTitle: TemplateText;
}

export interface ModelStylesSection {
  type: 'modelStyles';
}

/** "Build & Visualize Your Own ADU": the 3D design tool, opened on this plan */
export interface ModelDesignerSection {
  type: 'modelDesigner';
  eyebrow: TemplateText;
  title: TemplateText;
  text: TemplateText;
  /** Four points; the title is bold */
  points: { title: TemplateText; text: TemplateText }[];
  button: TemplateText;
  /** On the photo beside it */
  photoLabel: TemplateText;
}

export interface ModelResourcesSection {
  type: 'modelResources';
  eyebrow: TemplateText;
  title: TemplateText;
  text: TemplateText;
  /** Interior packages, open house (its photo is in the page styles), model catalog */
  cards: { title: TemplateText; text: TemplateText; button: Link; photo?: SizedPhoto & { mediaId: number } }[];
}

export interface ModelReviewsSection {
  type: 'modelReviews';
}

export interface ModelCtaSection {
  type: 'modelCta';
  title: TemplateText;
  build: TemplateText;
  consult: Link;
}

/** The client's design (main site): what the plan costs to build, and how it compares with the closest plans */
export interface ModelBuySection {
  type: 'modelBuy';
  cost: { eyebrow: TemplateText; title: TemplateText };
  compare: {
    eyebrow: TemplateText;
    title: TemplateText;
    text: TemplateText;
    duplexText: TemplateText;
    columns: { plan: string; size: string; rooms: string; cost: string; fees: string };
    current: TemplateText;
    note: TemplateText;
  };
}

export interface ModelRelatedSection {
  type: 'modelRelated';
}

export interface ModelFaqSection {
  type: 'modelFaq';
  /** The set of questions (content/faq/) */
  questions: FaqName;
  /** Reno pages not copied again from live: the head in the site's own questions design */
  head?: FaqHead;
  /** The client's design (main site): the plan's own questions first, under this head, then the common ones */
  own?: FaqHead;
}

export type ModelSection = ModelHeroSection | ModelOverviewSection | ModelStylesSection | ModelDesignerSection | ModelResourcesSection | ModelReviewsSection | ModelCtaSection | ModelBuySection | ModelRelatedSection | ModelFaqSection;
export type ModelSectionType = ModelSection['type'];

// ---- city ad landing pages (content/templates/landing-page.json)

/** City headline over the hero photo, the estimate button and the proof row (rating, licence, BBB) */
export interface LandingHeroSection {
  type: 'landingHero';
  eyebrow: TemplateText;
  title: TemplateText;
  text: TemplateText;
  phoneText: TemplateText;
  button: Link;
  note: TemplateText;
  rating: TemplateText;
  license: TemplateText;
  bbb: TemplateText;
}

/** The map of the city and the towns around it */
export interface LandingAreasSection {
  type: 'landingAreas';
  eyebrow: TemplateText;
  /** After the city's title line ({areasTitle}), in gold */
  titleAccent: TemplateText;
  button: Link;
}

/** A block every city landing page shows from the template (content/landing/templates/city-lp.html) */
export interface LandingBlockSection {
  type: 'landingBlock';
  block: 'proof' | 'calculator' | 'family' | 'reasons' | 'models' | 'whyImkat' | 'projects' | 'process' | 'financing' | 'reviews' | 'faq' | 'estimate' | 'scripts';
}

export type LandingSection = LandingHeroSection | LandingAreasSection | LandingBlockSection;
export type LandingSectionType = LandingSection['type'];

// ---- office-site home pages (content/templates/office-home-page.json)

/** A block of the main home page, in the office's words (lib/data/officeHomes.ts) */
export interface OfficeBlockSection {
  type: 'officeBlock';
  block: 'hero' | 'types' | 'backyard' | 'models' | 'calculator' | 'reviews' | 'benefits' | 'openHouse' | 'projects' | 'interior' | 'process' | 'financing' | 'blog';
}

/** The office's own offer, with the estimate button */
export interface OfficeOfferSection {
  type: 'officeOffer';
  /** The section's name for screen readers when the offer has no label */
  name: TemplateText;
  button: { href: string };
}

/** The cities the office serves, with a search box */
export interface OfficeAreasSection {
  type: 'officeAreas';
  eyebrow: TemplateText;
  search: TemplateText;
  /** After the number of cities */
  count: TemplateText;
  empty: { text: TemplateText; link: Link; after: TemplateText };
  more: TemplateText;
}

/** The office's questions; title and intro are the office's own */
export interface OfficeFaqSection {
  type: 'officeFaq';
  eyebrow: TemplateText;
  help: FaqHead['help'];
}

export type OfficeHomeSection = OfficeBlockSection | OfficeOfferSection | OfficeAreasSection | OfficeFaqSection;
export type OfficeHomeSectionType = OfficeHomeSection['type'];
