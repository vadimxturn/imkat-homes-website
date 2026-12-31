// The section list of the blog posts (content/templates/post-page.json).
import config from '@/content/templates/post-page.json';
import { loadTemplate, type LoadedTemplate } from '@/lib/templates/load';
import type { Post } from '@/types/post';
import type { PostSection, PostSectionType } from '@/types/templates';

const REQUIRED: Record<PostSectionType, string[]> = {
  postHeader: [],
  article: [],
  relatedPosts: ['eyebrow', 'title', 'text'],
  guideLinks: ['title'],
  sharedReviews: [],
  sharedFaq: [],
  postCta: ['title', 'text', 'phoneText', 'button.label', 'button.href'],
  postFaq: ['eyebrow', 'title', 'text', 'help.title', 'help.text', 'help.link.label', 'help.link.href'],
};

const cache = new Map<Post['layout'], LoadedTemplate<PostSection>>();

export function postPageTemplate(layout: Post['layout']): LoadedTemplate<PostSection> {
  let template = cache.get(layout);
  if (!template) {
    template = loadTemplate<PostSection>('content/templates/post-page.json', config, layout, REQUIRED, { nevada: layout === 'reno' || layout === 'renoGuide' });
    if (!template.sharedFrom) throw new Error(`content/templates/post-page.json: "${layout}" names no "sharedFrom" post`);
    cache.set(layout, template);
  }
  return template;
}
