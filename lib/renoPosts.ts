// Page records of the new Reno articles (content/extra/reno-posts.json, task C8, docs/reno-blog.md). Their pages are
// drawn by components/templates/PostTemplate.tsx from lib/data/posts.ts. Each article stays noindex and out of
// /sitemap.xml while approved === false.
import renoGuides from '@/content/extra/reno-posts.json';
import { allPosts, RENO_GUIDE_FRAME } from '@/lib/data/posts';
import { plain } from '@/lib/html/elements';
import type { PageRecord } from '@/types/content';
import type { Post } from '@/types/post';

interface GuideMeta {
  path: string;
  title: string;
  description: string;
  isoDate: string;
  approved: boolean;
}

const ORGANIZATION = { '@type': 'Organization', name: 'IMKAT Homes' };

function articleSchema(post: Post, meta: GuideMeta): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: meta.description,
    datePublished: meta.isoDate,
    image: post.image.src,
    author: ORGANIZATION,
    publisher: ORGANIZATION,
  });
}

function faqSchema(post: Post): string | undefined {
  if (!post.faq?.length) return undefined;
  const mainEntity = post.faq.map((item) => ({
    '@type': 'Question',
    name: plain(item.question),
    acceptedAnswer: { '@type': 'Answer', text: plain(item.answerHtml) },
  }));
  return JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity });
}

export function buildRenoPosts(captured: Record<string, PageRecord>): Record<string, PageRecord> {
  const frame = captured[RENO_GUIDE_FRAME];
  if (!frame) throw new Error(`lib/renoPosts.ts: frame page ${RENO_GUIDE_FRAME} not found`);
  const meta = new Map((renoGuides as GuideMeta[]).map((g) => [g.path, g]));
  const pages: Record<string, PageRecord> = {};
  for (const post of allPosts()) {
    const m = meta.get(post.path);
    if (post.layout !== 'renoGuide' || !m) continue;
    const faq = faqSchema(post);
    pages[post.path] = {
      ...frame,
      id: `extra:${post.path}`,
      title: m.title,
      description: m.description,
      ogImage: post.image.src,
      robots: m.approved ? 'index, follow' : 'nofollow, noindex',
      schema: faq ? [articleSchema(post, m), faq] : [articleSchema(post, m)],
    };
  }
  return pages;
}
