// Page records of the posts made in the CMS (content/blog-posts/, lib/data/postEdits.ts) and of the new Reno articles (content/extra/reno-posts.json, task C8, docs/reno-blog.md). Their pages are
// drawn by components/templates/PostTemplate.tsx from lib/data/posts.ts. Each article stays noindex and out of
// /sitemap.xml while approved === false.
import renoGuides from '@/content/extra/reno-posts.json';
import officeGuides from '@/content/extra/office-posts.json';
import { allPosts, getPost, newPostFrame, RENO_GUIDE_FRAME } from '@/lib/data/posts';
import { addedPosts, isoDay } from '@/lib/data/postEdits';
import { plain } from '@/lib/html/elements';
import type { PageRecord } from '@/types/content';
import type { Post } from '@/types/post';
import { withMainPhone } from '@/lib/text/phone';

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
  const meta = new Map(withMainPhone(renoGuides as GuideMeta[]).map((g) => [g.path, g]));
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

/** The posts made in the CMS: a stored post's page record with their own search texts and data */
export function buildNewPosts(captured: Record<string, PageRecord>): Record<string, PageRecord> {
  const pages: Record<string, PageRecord> = {};
  for (const site of ['main', 'reno'] as const) {
    const frame = captured[newPostFrame(site)]!;
    for (const p of addedPosts(site)) {
      if (captured[p.path]) throw new Error(`content/blog-posts: ${p.path} is already a page of the site`);
      const meta = { path: p.path, title: p.searchTitle!, description: p.description ?? '', isoDate: isoDay(p.date), approved: p.approved !== false };
      pages[p.path] = {
        ...frame,
        id: `extra:${p.path}`,
        title: meta.title,
        description: meta.description,
        ogImage: p.photo.url,
        robots: meta.approved ? 'index, follow' : 'nofollow, noindex',
        // the common questions stand under every post
        schema: [articleSchema(getPost(p.path)!, meta), ...frame.schema.filter((s) => s.includes('"FAQPage"'))],
      };
    }
  }
  return pages;
}

/** The office articles (content/extra/office-posts.json): a main post's page record, with the office's header, footer
 *  and popups (lib/localSites.js builds them as "<office>:<id>"). noindex while approved === false. */
export function buildOfficePosts(captured: Record<string, PageRecord>): Record<string, PageRecord> {
  const frame = captured[newPostFrame('main')];
  if (!frame) throw new Error(`lib/renoPosts.ts: frame page ${newPostFrame('main')} not found`);
  const meta = new Map((officeGuides as (GuideMeta & { office: string })[]).map((g) => [g.path, g]));
  const pages: Record<string, PageRecord> = {};
  for (const post of allPosts()) {
    const m = meta.get(post.path);
    if (post.layout !== 'phoenixGuide' || !m) continue;
    const faq = faqSchema(post);
    const key = (id: string) => `${m.office}:${id}`;
    pages[post.path] = {
      ...frame,
      id: `extra:${post.path}`,
      title: m.title,
      description: m.description,
      ogImage: post.image.src,
      robots: m.approved ? 'index, follow' : 'noindex, follow',
      header: frame.header && key(frame.header),
      footer: frame.footer && key(frame.footer),
      popups: (frame.popups || []).map(key),
      schema: faq ? [articleSchema(post, m), faq] : [articleSchema(post, m)],
    };
  }
  return pages;
}
