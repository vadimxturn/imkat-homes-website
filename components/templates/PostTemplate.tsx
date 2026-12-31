// A blog post: the sections listed for its layout in content/templates/post-page.json, in that order, filled with the
// post's content (lib/data/posts.ts). The root keeps WordPress's classes, which the post styles use.
import type { ComponentType } from 'react';
import { getPost } from '@/lib/data/posts';
import { postShared } from '@/lib/data/postFragments';
import { getSite } from '@/lib/data/sites';
import { postPageTemplate } from '@/lib/templates/postPage';
import { fillTokens } from '@/lib/text/tokens';
import { siteHref, siteLinks } from '@/lib/render/links';
import { polishHtml } from '@/lib/render/polish';
import { renoCopy } from '@/lib/renoCopy';
import { fillReviews } from '@/lib/reviews';
import { officeLocalizer } from '@/lib/localSites';
import type { PostSection } from '@/types/templates';
import type { PostContext, PostSectionProps } from '@/components/sections/post/context';
import PostHeader from '@/components/sections/post/PostHeader';
import Article from '@/components/sections/post/Article';
import RelatedPosts from '@/components/sections/post/RelatedPosts';
import GuideLinks from '@/components/sections/post/GuideLinks';
import { SharedFaq, SharedReviews } from '@/components/sections/post/Shared';
import PostCta from '@/components/sections/post/PostCta';
import PostFaq from '@/components/sections/post/PostFaq';

type SectionComponent = ComponentType<PostSectionProps<never>>;
const SECTIONS: Record<PostSection['type'], SectionComponent> = {
  postHeader: PostHeader,
  article: Article,
  relatedPosts: RelatedPosts,
  guideLinks: GuideLinks,
  sharedReviews: SharedReviews,
  sharedFaq: SharedFaq,
  postCta: PostCta,
  postFaq: PostFaq,
};

export default function PostTemplate({ path, wpBase }: { path: string; wpBase: string }) {
  const post = getPost(path);
  if (!post) throw new Error(`PostTemplate: no post at ${path}`);
  const site = getSite(post.site);
  const template = postPageTemplate(post.layout);
  const reno = post.site === 'reno';
  const office = post.layout === 'phoenixGuide' ? officeLocalizer('phoenix') : undefined;
  const tokens = { quote: site.quoteHref };
  const where = `content/templates/post-page.json (${path})`;
  const ctx: PostContext = {
    post,
    site,
    shared: postShared(template.sharedFrom!),
    postAt: (p) => {
      const linked = getPost(p);
      if (!linked) throw new Error(`${path} links to ${p}, which is not a post`);
      return linked;
    },
    t: (text) => fillTokens(text, tokens, where),
    href: (href) => siteHref(site, fillTokens(href, tokens, where)),
    polish: (html) => {
      const out = polishHtml(siteLinks(site, reno ? fillReviews(renoCopy(html)) : html), { site: post.site, wpBase, reno, eager: 0 });
      // an office article (Phoenix): the office's phone, links and Arizona wording
      return office ? office.localize(out) : out;
    },
  };
  return (
    <div className={post.rootClass} data-elementor-id="2068" data-elementor-post-type="elementor_library" data-elementor-type="single-post">
      {template.sections.map((section, i) => {
        const Section = SECTIONS[section.type] as ComponentType<PostSectionProps<typeof section>>;
        return <Section key={`${section.type}-${i}`} section={section} ctx={ctx} />;
      })}
    </div>
  );
}
