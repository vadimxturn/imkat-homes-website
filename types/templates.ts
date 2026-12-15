// Page templates built from sections (content/templates/*.json). A page type lists its sections in order, per site;
// each section has its own settings and text. The CMS edits the same shape later (Payload "blocks").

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

export interface PostCtaSection {
  type: 'postCta';
  title: TemplateText;
  /** The same message twice: the wide layout and the phone layout were written separately */
  text: TemplateText;
  phoneText: TemplateText;
  /** The wide layout's text sits in a paragraph, as the phone layout's always does (spacing differs per site) */
  wideParagraph?: boolean;
  points: TemplateText[];
  button: Link;
}

export interface PostFaqSection {
  type: 'postFaq';
  eyebrow: TemplateText;
  title: TemplateText;
  text: TemplateText;
  help: { title: string; text: string; link: Link };
}

export type PostSection = PostHeaderSection | ArticleSection | RelatedPostsSection | GuideLinksSection | SharedSection | PostCtaSection | PostFaqSection;
export type PostSectionType = PostSection['type'];
